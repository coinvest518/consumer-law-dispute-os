#!/usr/bin/env node
/**
 * server.js — read-only API for the Consumer Law pro-se database.
 *
 * Data source (in order):
 *   1. Firestore, when BOTH env vars are set:
 *        FIREBASE_PROJECT_ID            (a FRESH project made just for this
 *                                        database, e.g. consumer-law-db —
 *                                        NOT the mhegardens project)
 *        GOOGLE_APPLICATION_CREDENTIALS (path to a service-account key JSON)
 *        — or GOOGLE_APPLICATION_CREDENTIALS_JSON (the key JSON itself, for
 *        hosted deploys such as Vercel where there is no key file)
 *   2. Otherwise the bundled data/seed-data.json (offline fallback — the API
 *      is fully testable with no credentials at all).
 *
 * No credentials are embedded anywhere. Only GET endpoints exist; any other
 * method gets 405. Every item returned includes its source URL / citation.
 *
 * Run:  node server.js            (PORT env var, default 3101)
 */
"use strict";

const fs = require("fs");
const http = require("http");
const path = require("path");
const { URL } = require("url");

const PORT = parseInt(process.env.PORT || "3101", 10);
const COLLECTIONS = ["videos", "cases", "claims", "definitions", "cfpb_actions", "statutes", "litigation_claims", "pleading_blueprint"];

const DATA_PATH = path.join(__dirname, "..", "data", "seed-data.json");

let MODE = "json";
let DATA = null;

function loadJson() {
  return JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
}

function loadAdmin() {
  try {
    return require("firebase-admin");
  } catch (e) {
    try {
      return require("./node_modules/firebase-admin");
    } catch (e2) {
      return null;
    }
  }
}

async function init() {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const keyPath = process.env.GOOGLE_APPLICATION_CREDENTIALS;
  const keyJson = process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON;

  if (projectId && (keyPath || keyJson)) {
    const admin = loadAdmin();
    if (!admin) {
      console.warn("[api] firebase-admin not installed (run: npm install) — falling back to bundled JSON.");
    } else {
      try {
        let credential;
        if (keyJson) {
          credential = admin.credential.cert(JSON.parse(keyJson));
        } else {
          if (!fs.existsSync(keyPath)) throw new Error(`service-account key file not found: ${keyPath}`);
          credential = admin.credential.cert(keyPath);
        }
        admin.initializeApp({ credential, projectId });
        const db = admin.firestore();
        const data = {};
        for (const coll of COLLECTIONS) {
          const snap = await db.collection(coll).get();
          data[coll] = snap.docs.map((d) => d.data());
        }
        if (COLLECTIONS.some((c) => (data[c] || []).length === 0)) {
          console.warn("[api] Firestore connected but some collections are empty — did you run the seed script? Falling back to bundled JSON.");
        } else {
          DATA = data;
          MODE = "firestore";
          console.log(`[api] Firestore mode — project ${projectId}`);
          return;
        }
      } catch (err) {
        console.warn(`[api] Firestore init failed (${err.message}) — falling back to bundled JSON.`);
      }
    }
  }
  DATA = loadJson();
  MODE = "json";
  console.log("[api] JSON fallback mode — serving data/seed-data.json (no Firestore configured).");
}

// ---------- helpers ----------

function send(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(body);
}

function list(res, items) {
  send(res, 200, { count: items.length, data: items });
}

function notFound(res, what) {
  send(res, 404, { error: `${what} not found` });
}

function haystack(item) {
  return Object.values(item)
    .filter((v) => typeof v === "string" || typeof v === "number")
    .join(" ")
    .toLowerCase();
}

function matchQ(item, q) {
  return haystack(item).includes(q.toLowerCase());
}

// ---------- routes ----------

function handler(req, res) {
  if (req.method !== "GET") {
    return send(res, 405, { error: "read-only API — GET only" });
  }
  const u = new URL(req.url, "http://localhost");
  const parts = u.pathname.split("/").filter(Boolean);
  const q = u.searchParams.get("q");

  // GET / — index
  if (parts.length === 0) {
    return send(res, 200, {
      name: "Consumer Law Pro-Se Database API",
      mode: MODE,
      counts: Object.fromEntries(COLLECTIONS.map((c) => [c, (DATA[c] || []).length])),
      endpoints: [
        "GET /api/search?q=",
        "GET /api/claims?statute=",
        "GET /api/claims/:rank",
        "GET /api/cases?topic=&q=",
        "GET /api/cases/:id",
        "GET /api/videos",
        "GET /api/definitions?term=",
        "GET /api/cfpb",
        "GET /api/statutes",
        "GET /api/litigation",
        "GET /api/litigation/:id",
        "GET /api/pleading-blueprint",
      ],
    });
  }

  if (parts[0] !== "api") return notFound(res, "route");

  // GET /api/search?q=
  if (parts[1] === "search" && parts.length === 2) {
    if (!q) return send(res, 400, { error: "missing required query parameter: q" });
    const results = {};
    const counts = {};
    let total = 0;
    for (const coll of COLLECTIONS) {
      const hits = (DATA[coll] || []).filter((item) => matchQ(item, q));
      results[coll] = hits;
      counts[coll] = hits.length;
      total += hits.length;
    }
    return send(res, 200, { query: q, total, counts, results });
  }

  // GET /api/claims
  if (parts[1] === "claims" && parts.length === 2) {
    let items = [...(DATA.claims || [])].sort((a, b) => a.rank - b.rank);
    const statute = u.searchParams.get("statute");
    if (statute) items = items.filter((c) => (c.statute || "").toLowerCase().includes(statute.toLowerCase()));
    return list(res, items);
  }

  // GET /api/claims/:rank
  if (parts[1] === "claims" && parts.length === 3) {
    const item = (DATA.claims || []).find((c) => String(c.rank) === parts[2] || c.id === parts[2]);
    return item ? send(res, 200, item) : notFound(res, `claim rank ${parts[2]}`);
  }

  // GET /api/cases
  if (parts[1] === "cases" && parts.length === 2) {
    let items = [...(DATA.cases || [])];
    const topic = u.searchParams.get("topic");
    if (topic) items = items.filter((c) => (c.topic || "").toLowerCase().includes(topic.toLowerCase()));
    if (q) items = items.filter((c) => matchQ(c, q));
    return list(res, items);
  }

  // GET /api/cases/:id
  if (parts[1] === "cases" && parts.length === 3) {
    const item = (DATA.cases || []).find((c) => c.id === parts[2]);
    return item ? send(res, 200, item) : notFound(res, `case ${parts[2]}`);
  }

  // GET /api/videos
  if (parts[1] === "videos" && parts.length === 2) {
    return list(res, DATA.videos || []);
  }

  // GET /api/definitions
  if (parts[1] === "definitions" && parts.length === 2) {
    let items = [...(DATA.definitions || [])];
    const term = u.searchParams.get("term");
    if (term) items = items.filter((d) => (d.term || "").toLowerCase().includes(term.toLowerCase()));
    return list(res, items);
  }

  // GET /api/cfpb
  if (parts[1] === "cfpb" && parts.length === 2) {
    return list(res, DATA.cfpb_actions || []);
  }

  // GET /api/statutes
  if (parts[1] === "statutes" && parts.length === 2) {
    return list(res, DATA.statutes || []);
  }

  // GET /api/litigation — all 12 user-provided litigation claims, number order
  if (parts[1] === "litigation" && parts.length === 2) {
    const items = [...(DATA.litigation_claims || [])].sort((a, b) => a.number - b.number);
    return list(res, items);
  }

  // GET /api/litigation/:id — one claim by slug id or number
  if (parts[1] === "litigation" && parts.length === 3) {
    const item = (DATA.litigation_claims || []).find((c) => c.id === parts[2] || String(c.number) === parts[2]);
    return item ? send(res, 200, item) : notFound(res, `litigation claim ${parts[2]}`);
  }

  // GET /api/pleading-blueprint — all 8 user-provided pleading/standing rows
  if (parts[1] === "pleading-blueprint" && parts.length === 2) {
    return list(res, DATA.pleading_blueprint || []);
  }

  return notFound(res, "route");
}

module.exports = { handler };

if (require.main === module) {
  init().then(() => {
    http.createServer(handler).listen(PORT, () => {
      console.log(`[api] listening on http://localhost:${PORT} (mode: ${MODE})`);
    });
  });
}
