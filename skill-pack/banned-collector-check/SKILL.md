# Banned Collector Check (skill)

Status: IN BUILD — research in `../research/cfpb-banned-collectors.md`.

Flow: before writing a single letter, check the collector against the full
CFPB banned-debt-collector list (enforcement orders) and the FTC list. If
the collector is banned, the ban order becomes an exhibit — hand that to
`dispute-letter-draft` and `sue-pro-se` instead of a plain dispute.

Rules: only a ban backed by an order counts. A press-release claim is not a
ban — say which it is. Data lives in the database (new collection landing
with the research).
