#!/usr/bin/env node
/**
 * seed-firestore.js — seeds the Consumer Law pro-se database into Firestore.
 *
 * Reads data/seed-data.json (generated from the Python lists in
 * ~/workspace/tools/build-consumer-law-sheet.py — same data as the Google Sheet)
 * and writes one document per row into eight collections:
 *   videos, cases, claims, definitions, cfpb_actions, statutes,
 *   litigation_claims, pleading_blueprint
 * The last two collections are Promise's own user-provided dataset (Dec 4,
 * 2026) — citations in them were not independently re-verified.
 *
 * Seed into a FRESH Firebase project created just for this database
 * (e.g. consumer-law-db) — NOT an existing project. In the Firebase console:
 * create a new project, enable Firestore in production mode, then create a
 * service-account key (Project settings > Service accounts).
 *
 * If either variable is missing, this prints what is needed and exits 0
 * without writing anything.
 *
 * Setup:
 *   cd api && npm install        # installs firebase-admin (once)
 *   node seed-firestore.js       # idempotent — re-running overwrites the same docs
 */
"use strict";

const fs = require("fs");
const path = require("path");

const PROJECT_ID = process.env.FIREBASE_PROJECT_ID;
const KEY_PATH = process.env.GOOGLE_APPLICATION_CREDENTIALS;

if (!PROJECT_ID || !KEY_PATH) {
  console.log("Nothing written — Firebase is not configured.");
  console.log("");
  console.log("To seed Firestore, provide both environment variables:");
  console.log("  FIREBASE_PROJECT_ID            your Firebase / GCP project id");
  console.log("  GOOGLE_APPLICATION_CREDENTIALS absolute path to a service-account");
  console.log("                                 key JSON (Firebase console >");
  console.log("                                 Project settings > Service accounts");
  console.log("                                 > Generate new private key)");
  console.log("");
  console.log("Then run:  FIREBASE_PROJECT_ID=<id> \\");
  console.log("             GOOGLE_APPLICATION_CREDENTIALS=/path/to/key.json \\");
  console.log("             node seed-firestore.js");
  console.log("");
  console.log("No credentials are stored in this repo. The key file stays on your");
  console.log("machine and is only read by firebase-admin at run time.");
  process.exit(0);
}

if (!fs.existsSync(KEY_PATH)) {
  console.error(`ERROR: service-account key file not found: ${KEY_PATH}`);
  console.error("Check GOOGLE_APPLICATION_CREDENTIALS and try again.");
  process.exit(1);
}

let admin;
try {
  admin = require("firebase-admin");
} catch (e) {
  try {
    admin = require("./api/node_modules/firebase-admin");
  } catch (e2) {
    console.error("ERROR: firebase-admin is not installed.");
    console.error("Run:  cd api && npm install");
    process.exit(1);
  }
}

const DATA_PATH = path.join(__dirname, "data", "seed-data.json");
const seed = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));

const COLLECTIONS = [
  "videos",
  "cases",
  "claims",
  "definitions",
  "cfpb_actions",
  "statutes",
  "litigation_claims",
  "pleading_blueprint",
];

async function main() {
  admin.initializeApp({
    credential: admin.credential.cert(KEY_PATH),
    projectId: PROJECT_ID,
  });
  const db = admin.firestore();

  // Chunked batched writes (Firestore limit is 500 ops per batch).
  let batch = db.batch();
  let ops = 0;
  let total = 0;

  async function flush() {
    if (ops === 0) return;
    await batch.commit();
    batch = db.batch();
    ops = 0;
  }

  for (const coll of COLLECTIONS) {
    const docs = seed[coll] || [];
    for (const doc of docs) {
      const ref = db.collection(coll).doc(String(doc.id));
      batch.set(ref, doc); // full overwrite — re-running is idempotent
      ops += 1;
      total += 1;
      if (ops >= 400) await flush();
    }
    console.log(`${coll}: queued ${docs.length} docs`);
  }
  await flush();

  console.log(`Done. Wrote ${total} documents to project ${PROJECT_ID}.`);
  console.log("Collections: " + COLLECTIONS.join(", "));
  process.exit(0);
}

main().catch((err) => {
  console.error("ERROR seeding Firestore:", err.message || err);
  process.exit(1);
});
