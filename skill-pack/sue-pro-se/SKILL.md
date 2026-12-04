# Sue Pro Se (skill)

The sue path. Use when the user (or their agent) wants to file against a
furnisher, bureau, or collector — not just dispute. Data comes from the
Dispute OS database: `GET /api/litigation` (12 claims) and
`GET /api/pleading-blueprint` (8 rows). Base URL: `http://localhost:3101`
locally (deployed URL once live — never guess one).

## Flow

1. Pick the claim: `GET /api/litigation` — each row has statute wording,
   essential elements, standing cure, defenses + rebuttal, case law.
   Start with the claim whose elements the user's facts already meet.
2. Fix standing first: `GET /api/pleading-blueprint` — the 8 rows are the
   dismissal defects and their factual cures (name the specific lender, the
   exact date of denial/preclusion, the broker's statement, the specific
   tradelines). A complaint that skips this gets dismissed under
   TransUnion v. Ramirez.
3. Build the complaint from the claim row: statutory wording verbatim,
   elements as numbered allegations, rebuttal as the answer to the expected
   defense. Cite only the cases the row lists — and verify each citation
   before filing.
4. Check the collector first: use the `banned-collector-check` skill — a
   CFPB-banned collector changes the pleading (the ban order is an exhibit).
5. File, then diary the deadlines: answer period, discovery, and the
   dispute clocks in `deadline-tracker` still run in parallel.

## Rules

- ALWAYS cite the source the API returns. NEVER invent case names, citations
  or dollar amounts.
- LIMIT: the litigation claims and pleading blueprint are user-provided
  (Promise's Master Dataset, Dec 4, 2026). His real-case facts in them
  (Homestead Funding preclusion April 24, 2026; $1,275 charge-off on a
  $375-limit card; 50+ hours) are HIS facts — never reuse them as the new
  user's facts. Case citations there were NOT independently re-verified.
- Traps: §1681s-2(a) has NO private action — plead furnisher duties through
  §1681s-2(b) after CRA notice. FDCPA verification is a LOW bar — win on NO
  verification mailed or collection CONTINUING after a timely written
  dispute. Standing needs concrete harm/dissemination (Ramirez) — or file in
  state court.
- This is research, not legal advice. Verify every citation before filing.
