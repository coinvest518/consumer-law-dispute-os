# Consumer Law Dispute OS — Skill Pack

One skill per flow and task. A person takes what they need: copy a skill
folder into their agent's skills folder, point at the MCP server or the API,
or both. Every skill reads from the same database — real cases, real claims,
real statutes — so agents give better consumer-law answers instead of
inventing them.

## The three doors

**1. Skills folder (simplest).** Copy any folder below into your agent's
skills folder (Claude, OpenClaw, Hermes, ChatGPT, GrokBot, Kilo, Cline —
any harness that reads `SKILL.md`). No server needed for the lookup skills:
they call the public API. The action skills (send mail, track deadlines)
need the API/MCP door open and, where noted, the user's own accounts.

**2. MCP server.** `../mcp/` — one server, all tools (lookup, letter draft,
deadline math, mail log, banned-collector check). Point any MCP-capable agent
at it. (In build — see KANBAN.md.)

**3. REST API.** `../api/` — plain Node, zero runtime deps.
`GET /api/search?q=`, `/api/claims`, `/api/cases`, `/api/videos`,
`/api/definitions`, `/api/cfpb`, `/api/statutes`, `/api/litigation`,
`/api/pleading-blueprint`. Locally: `node server.js` → http://localhost:3101.

## The database connection

Data lives in Firestore, project `consumer-law-db` (fresh Firebase project,
made just for this database). 102 documents across 8 collections: videos 9,
cases 24, claims 8, definitions 12, cfpb_actions 12, statutes 17,
litigation_claims 12, pleading_blueprint 8. Same data as the Google Sheet.

- To run your own copy: create a Firebase project, enable Firestore,
  generate a service-account key, then
  `FIREBASE_PROJECT_ID=<id> GOOGLE_APPLICATION_CREDENTIALS=<key.json> node ../seed-firestore.js`
- The key file is NEVER committed. See `../.gitignore`.
- No key? The API falls back to the bundled `../data/seed-data.json`.

## Skills

| Skill | Flow / task | Status |
| --- | --- | --- |
| `consumer-law-lookup/` | Look up real cases, claims, definitions, statutes, CFPB actions | Live |
| `report-upload-parse/` | User uploads credit reports; parse + match to claims | Research landing |
| `dispute-letter-draft/` | Draft the dispute letter for a claim | Research landing |
| `certified-mail-send/` | Send it certified via an online provider | Research landing |
| `deadline-tracker/` | Log the tracking number; calendar + reminders; the legal clock | Research landing |
| `bureau-portal-dispute/` | Logged-in browser session; attach the letter on bureau portals | Research landing |
| `secondary-bureau-optout/` | Stop the sharing: freeze/opt-out at secondary bureaus | Research landing |
| `cfpb-complaint/` | File + track a CFPB complaint | Research landing |
| `banned-collector-check/` | Check a collector against the CFPB banned list | Research landing |
| `sue-pro-se/` | The sue path: pleading blueprint, filing steps, standing cures | Live (data-backed) |

Research notes feeding the in-build skills: `../research/`.
Board: `../KANBAN.md`.

## Rules every skill follows

- ALWAYS cite the source the database returns. Never present a case, statute
  or dollar amount without it.
- NEVER invent case names, citations, URLs or dollar amounts.
- This is research, not legal advice. Verify every citation before filing.
- The user connects their own payment to mail providers themselves. Agents
  never collect or handle payment.
