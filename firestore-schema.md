# Firestore Schema — Consumer Law Pro-Se Database

Source of truth: `data/seed-data.json`, generated from the Python lists in
`~/workspace/tools/build-consumer-law-sheet.py` (same data as the Google Sheet
"Consumer Law — Suing Debt Collectors Pro Se", spreadsheet ID
`1-0jHhfL9Fd8r7tozipLqqaJ2potHkkPObd-Ds5__474`). One Firestore collection per
sheet tab. Every document keeps its source URL / citation as a field — never
drop it, the API returns it with every item.

## Collections

### `videos` — one document per video (9 docs)
Document ID: the sheet row code (`A1` … `A9`).

| Field | Type | Notes |
|---|---|---|
| `id` | string | Same as document ID (`A1` … `A9`) |
| `creator` | string | Creator name + who they are, as presented on the channel |
| `title` | string | Video title |
| `url` | string | YouTube (or podcast-page) URL. `A8` has **no URL** — its value says so; never invent one |
| `length_views` | string | Length / views / age as shown 2026-12-04 |
| `documents_shown` | string | What documents/cases are shown on screen (graded from thumbnail, description, chapters — full videos were NOT watched end-to-end) |
| `key_tactic` | string | The tactic / claim the video teaches |

### `cases` — one document per case (24 docs)
Document ID: slug of the case name, e.g. `cushman-v-trans-union-corp-115-f-3d-220`.

| Field | Type | Notes |
|---|---|---|
| `id` | string | Slug, same as document ID |
| `topic` | string | One of: `e-OSCAR`, `e-OSCAR (background)`, `Inquiries`, `Charge-offs`, `FDCPA`, `Contract / Standing` |
| `case` | string | Full case name + citation |
| `court_year` | string | Court and year |
| `holding` | string | Holding, quoted where the source quotes |
| `why_it_matters` | string | Why it matters for a pro-se plaintiff, including CAUTION/LIMIT notes |
| `source` | string | URL to the opinion / summary — always returned by the API |

### `claims` — one document per claim (8 docs)
Document ID: the rank as a string (`1` … `8`).

| Field | Type | Notes |
|---|---|---|
| `id` | string | Same as document ID, the rank |
| `rank` | number | 1 = easiest to state and prove |
| `claim` | string | Claim name |
| `statute` | string | Statute / section, e.g. `FCRA §1681b(a), (f); liability §§1681n / 1681o` |
| `elements` | string | Elements to prove |
| `evidence` | string | The exact evidence that proves it |
| `why_illegal` | string | Why it is illegal, including LIMIT notes |

### `definitions` — one document per term (12 docs)
Document ID: slug of the term, e.g. `charge-off`, `permissible-purpose`.

| Field | Type | Notes |
|---|---|---|
| `id` | string | Slug, same as document ID |
| `term` | string | Term |
| `definition` | string | Definition text |
| `definition_type` | string | **Read this before citing.** `Black's Law Dictionary (via court)` / `Black's (9th ed. 2009…)` / `Black's Law Dictionary (1910…)` = verbatim Black's. Anything else (`Statutory …`, `Case-law standard …`, `Court-quoted dictionary (not Black's)`) is NOT a Black's quote — never label it as one |
| `source` | string | URL or statute citation |
| `how_it_applies` | string | How the definition applies in a debt-collection dispute |

Only `charge-off`, `assignment` and `standing` are verified verbatim Black's
text. The other nine rows are statutory / case-law definitions.

### `cfpb_actions` — one document per action (12 docs)
Document ID: `E1` … `E10` for enforcement actions, `complaints-2024` /
`complaints-2025` for the complaint-data rows.

| Field | Type | Notes |
|---|---|---|
| `id` | string | Same as document ID |
| `respondent` | string | Company / report name |
| `date` | string | Action date (`YYYY-MM-DD` or `YYYY-MM`) |
| `action` | string | Consent order / judgment / complaint-data |
| `conduct` | string | Conduct as found by the CFPB |
| `money` | string | Refunds / penalties. `E10`'s $14,046,207 allocation is from a secondary summary — verify on the CFPB Civil Penalty Fund page before using |
| `source` | string | CFPB or secondary-source URL |

### `statutes` — one document per provision (17 docs)
Document ID: slug of the section, e.g. `15-u-s-c-1681b`.

| Field | Type | Notes |
|---|---|---|
| `id` | string | Slug, same as document ID |
| `statute` | string | `FCRA`, `FDCPA` or `Reg. F` |
| `section` | string | Section, e.g. `15 U.S.C. §1681s-2(b) (§623(b))` |
| `what_it_does` | string | What the provision does |
| `private_right_of_action` | string | `Yes`, `NO private action — agency enforcement only`, `YES — the furnisher private claim`, or `—` |
| `source` | string | URL to the statute text / summary |

### `litigation_claims` — one document per claim (12 docs) — USER-PROVIDED
Document ID: slug of the claim name, e.g. `maximum-possible-accuracy`.
Source: Promise's own Master Consumer Law Litigation & Credit Dispute Dataset
(pasted Dec 4, 2026). His real-case facts in these rows (Homestead Funding
preclusion April 24, 2026; $1,275 charge-off on a $375-limit card; 50+ hours)
are HIS facts, kept verbatim. **Case citations here were NOT independently
re-verified — verify before filing.**

| Field | Type | Notes |
|---|---|---|
| `id` | string | Slug, same as document ID |
| `number` | number | 1–12, dataset order |
| `claim` | string | Claim name |
| `statute` | string | Statute & citation, e.g. `15 U.S.C. § 1681e(b) (Fair Credit Reporting Act)`. #12 is `Equitable doctrine, not a statute` (Estoppel by Silence) |
| `statutory_wording` | string | Statutory wording as quoted in the dataset (for #12, the doctrine's definition) |
| `essential_elements` | string | Elements to state a claim (Rule 12(b)(6)) |
| `standing_cure` | string | How to plead concrete injury / the pleading cure. `— (none stated in source)` where the dataset lists none |
| `defenses` | string | Defendant's anticipated defenses. `— (none stated in source)` where the dataset lists none |
| `rebuttal` | string | How to defeat the defense. `— (none stated in source)` where the dataset lists none |
| `case_law` | string | Governing case law as cited in the dataset (not independently re-verified) |
| `source` | string | `User-provided — Promise's Master Consumer Law Litigation & Credit Dispute Dataset (Dec 4, 2026); citations not independently re-verified` |

### `pleading_blueprint` — one document per requirement (8 docs) — USER-PROVIDED
Document ID: slug of the requirement, e.g. `article-iii-standing-economic-harm`.
Same user-provided source and caveat as `litigation_claims` above.

| Field | Type | Notes |
|---|---|---|
| `id` | string | Slug, same as document ID |
| `requirement` | string | Requirement (standing / claim area) |
| `dismissal_defect` | string | Why pro se cases get dismissed — the pleading defect |
| `factual_cure` | string | Mandatory factual cure to survive dismissal |
| `case_authority` | string | Key case authority as cited in the dataset (not independently re-verified) |
| `source` | string | Same user-provided source label as above |

## Suggested indexes

Firestore auto-indexes every single field, so the API's filters below already
work with no composite indexes at this size. Add these composites only if
query volume grows or you add `orderBy` clauses:

| Collection | Composite index | For |
|---|---|---|
| `cases` | `topic` ASC + `case` ASC | `GET /api/cases?topic=…` sorted by case name |
| `cases` | `topic` ASC + `court_year` DESC | topic filter sorted newest-first |
| `claims` | `rank` ASC | `GET /api/claims` in rank order (already the doc ID, so optional) |
| `cfpb_actions` | `date` DESC | newest enforcement actions first |
| `statutes` | `statute` ASC + `section` ASC | grouped statute listing |

Full-text search (`GET /api/search?q=…`) is done in memory by the API over
all documents (102 docs total) — no index needed. If the dataset grows past a
few thousand docs, move search to a dedicated search service instead of
scanning collections.

## Seeding

Run `node seed-firestore.js` from this folder (see `api/README.md`). It writes
all 102 documents with `set(..., { merge: false })` — re-running it overwrites
with the same data, so it is idempotent. It never deletes documents: remove a
stale doc by hand in the Firebase console if a row is ever removed from the
seed data.
