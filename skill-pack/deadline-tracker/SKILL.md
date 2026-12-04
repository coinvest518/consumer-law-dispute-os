# Deadline Tracker (skill)

Status: IN BUILD — research in `../research/deadlines-and-tracking.md`.

Flow: when a letter is mailed, log its certified tracking number. The legal
clock starts on the DELIVERY date, not the mail date: bureau investigation
30 days (FCRA §1681i; 45 days when the dispute came through the free annual
report), furnisher duties §1681s-2(b), FDCPA validation 30 days (§1692g),
CFPB complaint 15/60 days. Create calendar events (mailed / delivered /
deadline) and fire reminders at T-7, T-3, T-0, plus overdue escalation —
a blown deadline is itself the next claim.

Rules: poll USPS tracking daily. Never compute a deadline from the mail
date. If delivery is unconfirmed, the clock has not started — say so.
