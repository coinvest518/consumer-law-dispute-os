# Dispute Letter Draft (skill)

Status: IN BUILD — research landing in `../research/`.

Flow: take a matched claim (`consumer-law-lookup`, `report-upload-parse`)
and draft the dispute letter from the pleading blueprint: statutory wording
verbatim, the facts as numbered allegations, the exact ask (delete / correct /
mark disputed), and the evidence list. One letter per furnisher/bureau per
item. Keep the user's real facts only — never borrow Promise's example facts
from the dataset.

Rules: cite the statute and the case the database returns. The letter goes
out certified — hand it to `certified-mail-send` and `deadline-tracker`.
