# Consumer Law Pro-Se Database — API + Firestore backend

Turns the Google Sheet "Consumer Law — Suing Debt Collectors Pro Se"
(ID `1-0jHhfL9Fd8r7tozipLqqaJ2potHkkPObd-Ds5__474`) into an API AI agents
can query, backed by Firestore in a **fresh, dedicated Firebase project**
(e.g. `consumer-law-db`) — not the mhegardens project.

## Layout

- `data/seed-data.json` — the data: 9 videos, 24 cases, 8 claims, 12
  definitions, 12 CFPB rows, 17 statutes, 12 litigation claims and 8
  pleading-blueprint rows (the last two user-provided, Dec 4, 2026).
  Generated from the Python lists in
  `~/workspace/tools/build-consumer-law-sheet.py` (regenerate with
  `tools-generate-seed.py`).
- `firestore-schema.md` — Firestore data model: one collection per tab,
  document fields, suggested indexes.
- `seed-firestore.js` — seeds Firestore from `data/seed-data.json`. Config
  only via `FIREBASE_PROJECT_ID` + `GOOGLE_APPLICATION_CREDENTIALS`. Exits 0
  with instructions if they are missing. Never embeds credentials.
- `api/` — the read-only Node API (`server.js`, plain `http`, zero runtime
  deps) + `README.md` (run locally / seed / deploy to Vercel).
- `tools-generate-seed.py` — regenerates `data/seed-data.json` from the
  sheet-build Python lists. No data is retyped.

## Quick start

```bash
cd api && node server.js        # http://localhost:3101, JSON fallback mode
curl localhost:3101/api/claims  # 8 claims
```

Firebase setup (fresh project) is in `api/README.md`. Agent usage is in
`~/workspace/custom-skills/local-consumer-law-api/SKILL.md`.

## GitHub + skill pack

Public repo: `coinvest518/consumer-law-dispute-os` — this whole folder,
built with Firebase (Firestore project `consumer-law-db`) as the backend.
The service-account key is NEVER committed (see `.gitignore`).

`skill-pack/` — one skill per flow and task. A person copies the skill
folders they need into their agent's skills folder (any harness: Claude,
OpenClaw, Hermes, ChatGPT, GrokBot, dots, jev), points at the MCP server
or the REST API, and the skills read the live database. `skill-pack/README.md`
is the install guide. Board: `KANBAN.md`.
