# Bureau Portal Dispute (skill)

Status: IN BUILD — research in `../research/bureau-portal-attach.md`.

Flow: the user stays logged in to the bureau portal (Equifax / Experian /
TransUnion) in their browser; the agent drives that logged-in session and
attaches/uploads the dispute letter + evidence on the portal, then saves
the portal's confirmation/receipt. Same pattern for annualcreditreport.com
dispute routing and CFPB complaint attachments.

Rules: only ever act inside the user's own logged-in session, on their
instruction. Never ask for their portal password — the session is theirs.
Save every confirmation number the portal returns.
