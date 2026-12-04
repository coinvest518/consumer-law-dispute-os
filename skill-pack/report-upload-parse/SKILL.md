# Report Upload Parse (skill)

Status: IN BUILD — research landing in `../research/report-upload-ingestion.md`.

Flow: the user uploads their credit reports (annualcreditreport.com PDFs
from Equifax / Experian / TransUnion). Parse personal info, tradelines,
inquiries, negative items and dates. Match each parsed item to a claim in
the database (`consumer-law-lookup` skill) — e.g. an inquiry with no
permissible purpose → claim 1, §1681b. Hand the matches to
`dispute-letter-draft`.

Rules: reports contain full PII — handle/redact per the research note.
Never store a report outside the user's own storage without their say-so.
