# Consumer Law Lookup (skill)

Look up real consumer-law material from the Dispute OS database before
answering anything about suing debt collectors, disputing credit reporting,
or FCRA/FDCPA claims. Base URL: `http://localhost:3101` locally (the
deployed URL goes here once live — check with the user, never guess one).
Data: Firestore project `consumer-law-db`, 102 docs across 8 collections;
same data as the Google Sheet. Full endpoint reference:
`../api/README.md` and the skill `local-consumer-law-api/SKILL.md`.

- GET only — any other method returns 405. Lists return
  `{ "count": N, "data": [...] }`; single items return the object.
- ALWAYS cite: every item carries a `source` URL/citation — include it in
  any answer built from the API. Never present a case, statute or dollar
  amount without its source.
- NEVER invent: no case names, citations, URLs or dollar amounts beyond what
  the API returns. Video A8 has no URL — say so, never guess one.

## Endpoints

- `GET /api/search?q=inquiry` — full-text search across all 8 collections.
- `GET /api/claims` — 8 claims, easiest first; `?statute=1681b` filters;
  `/api/claims/1` for one claim by rank.
- `GET /api/cases` — 24 cases; `?topic=e-oscar|Inquiries|FDCPA|Contract / Standing`,
  `?q=` filters; `/api/cases/<slug>` for one case.
- `GET /api/videos` — 9 videos. `GET /api/definitions?term=` — 12 definitions.
- `GET /api/cfpb` — 12 CFPB rows. `GET /api/statutes` — 17 statutes.
- `GET /api/litigation` — 12 user-provided litigation claims; `/api/litigation/<id|n>`.
- `GET /api/pleading-blueprint` — 8 pleading/standing rows.

## How to answer from it

- Easiest claim first: `/api/claims/1` (unauthorized inquiry, §1681b — the
  report's inquiries section is the exhibit). Then 2 (failure to mark
  disputed, *Saunders*), 3–4 (e-OSCAR / furnisher rubber-stamp).
- e-OSCAR cases: `/api/cases?topic=e-oscar` — Cushman ("merely parroting"),
  Johnson v. MBNA ($90,300), Hinkle, Gorman, Dixon-Rollins.
- Asymmetry argument: "Plaintiff cannot access Defendant's internal records,
  the original creditor's records, or the e-OSCAR transmission; only
  Defendant can. The FCRA therefore places the duty of a reasonable
  investigation on Defendant (§§1681i, 1681s-2(b))."
- Traps, state them when they apply: FDCPA "verification" is a LOW bar
  (Chaudhry; Walton). A debt buyer collecting its own purchased debt is NOT
  an FDCPA "debt collector" (Henson). FCRA standing after TransUnion v.
  Ramirez needs concrete harm / dissemination. Charge-off ≠ forgiveness.
  §1681s-2(a) has NO private action — plead through §1681s-2(b).
- LIMITS: only charge-off, assignment and standing are verbatim Black's Law
  Dictionary — check `definition_type` before citing. The litigation claims
  and pleading blueprint are user-provided (Dec 4, 2026); citations there
  were NOT independently re-verified — verify before filing. Videos were NOT
  watched end-to-end. Do not claim Johnson/Saunders plaintiffs were pro se.
- This is research, not legal advice. Never file anything on the API's
  say-so alone — verify the citation first.
