# Consumer Law Dispute OS — Kanban

Goal: turn the Consumer Law database (Firestore, 102 docs, API live) into a full
dispute system AI agents can run on their own: letters, deadlines, certified
mail, tracking, reminders, secondary-bureau opt-outs, CFPB complaints.

Source of truth for data: Firestore project `consumer-law-db` (seeded Dec 4, 2026).
Seed/API live in `~/workspace/tools/consumer-law-api/`.
Skill: `~/workspace/custom-skills/local-consumer-law-api/SKILL.md`.

## Columns

- BACKLOG — researched, not started
- DOING — a lane agent is on it
- BLOCKED — needs Promise (a key, a payment method, a decision)
- DONE — verified live, not just written

## Lanes

### 1. Certified mail providers (research)
- [x] DONE List ALL online certified-mail providers (USPS Click-N-Ship, LetterStream, Online Certified Mail, Click2Mail, PostalMethods, Lob, PostGrid, Inkit, Mailform, others) — 24 full entries + 8 extras in research/certified-mail-providers.md
- [x] DONE For each: agent-sendable API? pricing per letter, setup requirements, tracking webhook
- [x] DONE Pick the default send lane (API-first) + the manual fallback lane — API-first: PostalForm Projects API ($10.20 / $13.20 w/ ERR); manual: LetterStream ($8.63 / $11.54 w/ ERR). Click-N-Ship does NOT sell certified mail (Nov 2026).

### 2. Dispute engine (letters + deadlines)
- [ ] BACKLOG Letter templates per claim (from the 8 ranked claims + 12 litigation claims)
- [x] DONE Deadline engine: FCRA 30-day (45 via annualcreditreport.com), furnisher 30-day, FDCPA 30-day validation, CFPB 15/60-day windows — clock starts on certified-mail DELIVERY date — research/deadlines-and-tracking.md
- [ ] BACKLOG Mail log: tracking number in → calendar events out (mailed, delivered, deadline) → auto-reminders T-7 / T-3 / T-0 / overdue

### 3. Tracking + calendar + crons
- [x] DONE USPS tracking check (API vs scrape) for logged tracking numbers — Tracking API v3 (OAuth2, USPS Business Account); Apr 1 2026 MID access-control catch flagged; public-page scrape unreliable (Akamai)
- [ ] BACKLOG Calendar integration for deadline events
- [ ] BACKLOG Cron jobs: daily tracking poll, reminder sender, CFPB complaint status check

### 4. Secondary bureaus — stop the sharing
- [x] DONE Full list of secondary consumer reporting agencies (LexisNexis, CoreLogic, Innovis, ChexSystems, Early Warning, The Work Number, NCTUE, SageStream, Clarity, DataX, MicroBilt, FactorTrust, Teletrack, PRBC, ARS, others) — 39 bureaus with entries in research/secondary-bureaus.md; ARS defunct (stopped furnishing 2024-10-31); TeleTrack now DataX
- [x] DONE Opt-out / freeze route for each + the CFPB list of consumer reporting companies — CFPB list is Jan 2025 edition; 20 of 64 offer a freeze; 47 URLs flagged unverified (portals blocked reads — phone/mail routes verified as fallback)
- [x] DONE Prescreen opt-out (optoutprescreen.com) + bureau dispute portals — weekly free reports confirmed permanent via annualcreditreport.com

### 5. CFPB banned / illegal collectors
- [x] DONE Full CFPB banned-debt-collector list (enforcement orders) + FTC banned list — research/cfpb-banned-collectors.md: CFPB has NO consolidated list (bans only as individual orders); FTC has one page but it lags (14 cases, newest Dec 2024, misses Global Circulation May 2025). Verified: FTC 104 defendants / 18 cases, CFPB 32 / 7 matters, grand total 136 full bans + 1 partial (Performant, student loans only). CFPB 32 is a verified lower bound (361 actions not fully read).
- [ ] BACKLOG Add as a Firestore collection + API endpoint

### 6. Distribution — skill / MCP / API / GitHub
- [x] DONE Extend the agent skill with the dispute flow → `skill-pack/`: 10 skills, one per flow/task (lookup + sue-pro-se live, 8 in build on research)
- [ ] BACKLOG MCP server (data + letter + deadline + mail-log tools)
- [x] DONE GitHub repo so other agents can install it → `coinvest518/consumer-law-dispute-os` (public, Firebase backend, key never committed)
- [x] DONE Decide: which AI/harness the agents run on — RESOLVED Dec 4: all harnesses, harness-agnostic

### 7. Onboarding questions (ask + log)
- [x] DONE What AI will the agents use? → ALL harnesses/systems: Hermes, OpenClaw, Claude, ChatGPT, GrokBot, dots, jev, any MCP/skill/API-capable agent. Distribution is harness-agnostic (skill + MCP + API).
- [x] DONE Who is this for? → Humans + their agent teams. Easy setup, like a credit-repair agent system/team.
- [x] DONE May agents SEND certified mail? → Yes once the USER connects their own payment to the provider. We explain setup; they connect payment themselves.
- [x] DONE "Kirk" / "Jev dots" meaning → agent tools/systems; folded into "all harnesses" (no separate Kirk lane).

### 8. Report upload + ingestion
- [x] DONE User uploads credit reports (annualcreditreport.com PDFs) — parse tradelines, inquiries, personal info, negative items — research/report-upload-ingestion.md: ACR is online-view only, user must Print → Save as PDF; weekly free reports permanent; 3 bureau layouts differ (need 3 detectors + 1 normalizer); NO open-source US credit-report parser exists — custom build required (PyMuPDF + pdfplumber + OCR fallback, local-only)
- [x] DONE Match parsed items to claims in the database automatically — 16 claim mappings covering all 8 ranked claims; unauthorized inquiry §1681b is the highest-value automated detection; rubber-stamp claims need dispute-response logs joined — report alone never proves them

### 9. Browser-control attach flow
- [x] DONE Logged-in session: user logged into bureau portal → agent drives the browser, attaches/uploads the dispute letter + evidence — research/bureau-portal-attach.md. Key finding: NO portal accepts a letter as the dispute itself — portal form is the dispute; letter rides as 1 of 5 attachments. Certified mail remains the only letter-first channel.
- [x] DONE Per-bureau portal mechanics: Equifax / Experian / TransUnion dispute upload (accepted file types, size limits, confirmation receipts) — Equifax 5MB/file; Experian 5MB/file, 15MB total, 5 docs; TransUnion JPG/PDF/TIFF only, 5 docs, size unverified. Biggest blocker: Experian 2FA/user-presence re-challenge + bot detection; TransUnion no-save, one dispute at a time.

### 10. Payment setup guides
- [x] DONE Per-provider guide: how the USER connects their own payment (card) to the certified-mail platform themselves — 12 providers in research/payment-setup-guides.md; PostalForm = machine pay/checkout link, PostGrid = card/bank, Lob = credits (+3% card), LetterStream = pay-as-you-go or $20+ prepay
- [x] DONE No payment handling on our side — explain, don't collect

## Open decisions (need Promise)
1. AI/harness for the agents. — RESOLVED Dec 4: all harnesses, harness-agnostic.
2. Audience: own use vs product for other agents. — RESOLVED Dec 4: humans + agent teams, easy setup.
3. Send authority: agents send mail themselves, or prepare-only. — RESOLVED Dec 4: user connects own payment; agents send after that.
4. "Kirk" + "Jev dots" meaning. — RESOLVED Dec 4: agent tools/systems, covered by "all harnesses."
