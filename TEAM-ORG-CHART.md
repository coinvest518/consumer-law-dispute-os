# Consumer Law Dispute OS — Team Org Chart

Remade from the reference: **THE ARC OF THE A — AI Assistant Team**
(Antoine Roberson), saved at `research/refs/arc-of-the-a-ai-assistant-team-org-chart.jpg`.
Same shape — a human on top, a chief of staff routing everything, four
departments of role agents — rebuilt for one person's credit repair, run
automatic and autonomous.

Reference image 2: `research/refs/grok-bot-team-6-bots-tristan-horn.jpg`
(Command Center hub + 6 role bots) — same hub-and-spokes idea.

## The chart

**THE PERSON — Founder & Owner (you)**
Final approval on all work. Nothing files, sends, or spends without your tap.

**COMMAND — Chief of Staff (the hub agent)**
All work routes through COMMAND. Priorities, coordination, quality check,
executive briefs. COMMAND assigns every job to a role agent, checks its
output against the database, and only brings you the decisions that need a
human: approve a letter, connect a payment, file a complaint, file a suit.

### Department 1 — INTAKE & EVIDENCE
- **REPORT** — Report Upload & Parse. Takes your uploaded credit reports
  (annualcreditreport.com PDFs), parses tradelines, inquiries, negatives.
  Skill: `report-upload-parse`.
- **MATCH** — Claim Matcher. Matches every parsed item to a claim in the
  database and ranks it easiest-first (§1681b inquiry first). Skill:
  `consumer-law-lookup`.

### Department 2 — LETTERS & MAIL
- **DRAFT** — Letter Draft. Writes the dispute letter from the pleading
  blueprint: statute verbatim, facts as allegations, the exact ask.
  Skill: `dispute-letter-draft`.
- **SEND** — Certified Mail. Sends it certified through the online provider
  (PostalForm default) and returns the tracking number the same moment.
  Skill: `certified-mail-send`.
- **CLOCK** — Deadline Tracker. Logs the tracking number; the legal clock
  starts on the DELIVERY date. Calendar events + reminders T-7 / T-3 / T-0
  / overdue. A blown deadline is the next claim. Skill: `deadline-tracker`.

### Department 3 — RESEARCH & LAW
- **LOOKUP** — Case Law. Real cases, statutes, definitions, CFPB actions
  from the database. Nothing invented, everything cited. Skill:
  `consumer-law-lookup`.
- **BANNED** — Collector Check. Checks every collector against the 136
  CFPB/FTC banned collectors before a letter goes out. Skill:
  `banned-collector-check`.
- **OPT-OUT** — Secondary Bureaus. Freezes/opt-outs at the 39 secondary
  bureaus so the data stops being shared after the big three are disputed.
  Skill: `secondary-bureau-optout`.

### Department 4 — ESCALATION & COURT
- **CFPB** — Complaints. Files at consumerfinance.gov/complaint when a
  dispute is ignored or a deadline blows (15-day response, 60-day resolve).
  Skill: `cfpb-complaint`.
- **SUIT** — Sue Pro Se. Builds the complaint from the litigation claims +
  pleading blueprint, standing cures first. Skill: `sue-pro-se`.

## Autonomy rules (automatic AND autonomous — with gates)

| Runs on its own | Needs your tap |
| --- | --- |
| Parse reports, match claims, look up law | Approve a letter before it sends |
| Draft letters, compute deadlines, track mail | Connect payment to a mail provider |
| Send reminders, check CFPB status | File a CFPB complaint |
| Opt-outs at secondary bureaus (no money moves) | File a lawsuit |
| Portal disputes where no 2FA blocks | Experian portal (2FA re-challenge — you present) |

Money never moves without you. Payment is connected by you, in the
provider's own dashboard; agents never touch card details.

## The workflow, end to end (one person, automatic)

1. **You upload** your credit reports (annualcreditreport.com → Print →
   Save as PDF). REPORT parses them.
2. **MATCH** ranks every bad item against the database's claims.
3. **LOOKUP + BANNED** verify the law and the collector.
4. **DRAFT** writes one letter per item per bureau/furnisher.
5. **You approve** the letters (one tap — COMMAND brings them as a batch).
6. **SEND** mails them certified; **CLOCK** starts on delivery day.
7. **CLOCK** reminds you at T-7 / T-3 / T-0; **OPT-OUT** runs the secondary
   bureaus in parallel.
8. **Response lands** → COMMAND reads it: fixed (close it), ignored
   (CFPB files), verified-but-wrong (second round / SUIT).
9. **Escalation ladder:** second dispute → CFPB complaint → SUIT, each step
   using the blown deadline as its evidence.

## Setup for a person (the easy version)

1. Copy the `skill-pack/` folders into your agent's skills folder.
2. Point the agent at the API or MCP server (see `skill-pack/README.md`).
3. Upload your reports. Approve the first batch of letters. Connect payment
   to the mail provider when SEND asks. Everything after that runs itself
   until a decision needs you.
