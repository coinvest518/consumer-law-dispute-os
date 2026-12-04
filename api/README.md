# Consumer Law Pro-Se Database API

Read-only API over the "Consumer Law — Suing Debt Collectors Pro Se"
database (FCRA / FDCPA pro-se claims, cases, videos, definitions, CFPB
actions, statutes). Same data as the Google Sheet
(ID `1-0jHhfL9Fd8r7tozipLqqaJ2potHkkPObd-Ds5__474`); the seed data lives in
`../data/seed-data.json`, generated from
`~/workspace/tools/build-consumer-law-sheet.py`.

## Run locally (no setup, no credentials)

```bash
node server.js
# listening on http://localhost:3101 (mode: json)
```

With no environment variables the API serves the bundled `seed-data.json` —
fully testable offline. `PORT` overrides the port.

## Connect Firebase (fresh project, when ready)

The database lives in its own dedicated Firebase project — **not** the
mhegardens project. Nothing here hardcodes a project id; it all comes from
env vars.

1. **Create a new Firebase project** in the console (any name, e.g.
   `consumer-law-db`).
2. **Enable Firestore** in production mode (Build > Firestore Database >
   Create database > Production mode).
3. **Create a service-account key:** Project settings > Service accounts >
   Generate new private key. Save the JSON file somewhere safe on your
   machine (never commit it).
4. **Install the dependency** (once): `npm install`
5. **Seed it** (from `~/workspace/tools/consumer-law-api/`):
   ```bash
   FIREBASE_PROJECT_ID=consumer-law-db \
   GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account-key.json \
   node seed-firestore.js
   ```
   Idempotent — re-running overwrites the same 102 documents.
6. **Run the API against Firestore** with the same two env vars set:
   ```bash
   FIREBASE_PROJECT_ID=consumer-law-db \
   GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account-key.json \
   node server.js
   # listening on http://localhost:3101 (mode: firestore)
   ```
   If Firestore is empty or unreachable, the API warns and falls back to the
   bundled JSON instead of crashing.

## Endpoints (GET only — anything else returns 405)

| Endpoint | What it returns |
|---|---|
| `GET /` | API index: mode, counts, endpoint list |
| `GET /api/search?q=` | Full-text search across all 8 collections, grouped, with per-collection counts |
| `GET /api/claims` | All 8 claims, rank order; `?statute=` filters (e.g. `?statute=1681b`) |
| `GET /api/claims/:rank` | One claim by rank (1–8) |
| `GET /api/cases` | All 24 cases; `?topic=` (e.g. `?topic=e-oscar`) and `?q=` filters |
| `GET /api/cases/:id` | One case by slug id (e.g. `cushman-v-trans-union-corp-115-f-3d-220`) |
| `GET /api/videos` | All 9 videos |
| `GET /api/definitions?term=` | All 12 definitions; `?term=` filters by term (e.g. `?term=charge`) |
| `GET /api/cfpb` | All 12 CFPB rows (10 actions + 2 complaint-data rows) |
| `GET /api/statutes` | All 17 statutes |
| `GET /api/litigation` | All 12 user-provided litigation claims, number order |
| `GET /api/litigation/:id` | One litigation claim by slug id or number (e.g. `maximum-possible-accuracy`, `1`) |
| `GET /api/pleading-blueprint` | All 8 user-provided pleading/standing rows |

Every item includes its `source` URL / citation. Lists return
`{ "count": N, "data": [...] }`; single items return the object; missing
items return 404 `{ "error": "... not found" }`.

## Deploy to Vercel as serverless functions

Two options. Option A is zero-config; Option B wires live Firestore.

**Option A — static data (recommended first):** deploy this whole
`consumer-law-api/` folder as the Vercel project root. Add `api/index.js`:

```js
const { handler } = require("./server");
module.exports = (req, res) => handler(req, res);
```

`server.js` only starts listening when run directly (`require.main ===
module`), so requiring it from a function is safe. Vercel turns
`api/index.js` into a serverless function at `/api/*` and bundles
`../data/seed-data.json` with it. No env vars needed — the API serves the
bundled data. Re-deploy when the seed data changes.

**Option B — live Firestore:** same as A, plus set these env vars in the
Vercel dashboard (Project > Settings > Environment Variables):

- `FIREBASE_PROJECT_ID` — the fresh project id (e.g. `consumer-law-db`)
- `GOOGLE_APPLICATION_CREDENTIALS_JSON` — the whole service-account key JSON
  pasted as the variable value (there is no key file on Vercel, so the API
  reads the JSON from this variable instead of
  `GOOGLE_APPLICATION_CREDENTIALS`)

Then seed once from your machine as above, and the deployed API reads
Firestore. If the env vars are missing or Firestore is unreachable, the
function falls back to the bundled JSON.

## Files

- `server.js` — the API (plain Node `http`, no framework)
- `package.json` — `firebase-admin` (only needed for Firestore mode / seeding)
- `../seed-firestore.js` — Firestore seeder (env-var config only)
- `../firestore-schema.md` — collections, fields, suggested indexes
- `../data/seed-data.json` — the data (102 rows)
