# Bureau Portal Attach Flow — Research (Lane 6)

**Project:** Consumer Law Dispute OS — browser-control attach flow
**Researched:** 2026-12-04 (all claims checked this date; portal details change often)
**Method:** Web search + public page-text fetching only. No live browser, no sign-in, no test submissions. Where a detail could not be verified from a public page (bureau help pages, CFPB guides, bureau FAQs), it is marked **unverified — re-check live before building**.

## How this flow is supposed to work

The user is logged into a bureau's dispute portal in their own browser session. An AI agent (harness-agnostic: Hermes, OpenClaw, Claude, ChatGPT, GrokBot, etc.) drives that logged-in session — GrokBot-style — to attach/upload the dispute letter and evidence, fill the form fields, and submit. The agent does **not** log in itself; it operates a session the user already authenticated.

**Key design consequence found by this research:** all three bureau portals are built around *their own* form flow — select the item on your report, pick a reason code, type a short explanation, attach supporting documents as evidence. None of them is designed to accept a free-form dispute *letter* as the primary submission. A multi-page PDF letter can be attached as one of the supporting documents, but the portal's structured fields are the dispute itself. Certified mail remains the only channel where the letter *is* the dispute.

---

## 1. Equifax

### Portal URL and access
- **Dispute portal:** https://www.myequifax.com (Equifax's own help page names myEquifax as the dispute site; new users must create an account first, existing users log in) — [Equifax help: Correct or Dispute Information on Credit Report](https://www.equifax.com/personal/help/article-list/-/h/a/correct-dispute-information-credit-reports)
- **Alternate entry:** https://www.equifax.com/personal/credit-report-services/credit-dispute — [Client Dispute Manager Software](https://clientdisputemanagersoftware.com/how-to-dispute-credit-report-errors-with-equifax-experian-and-transunion/)
- **Account creation / identity verification:** register with full name, Social Security number, date of birth, and current address; Equifax verifies identity before granting access. Failed knowledge-based verification questions can lock the online registration flow, forcing offline verification by mail/upload of ID, utility bill, and Social Security card — [About Credit Cards](https://www.aboutcreditcards.org/credit-building/credit-scores/credit-report-agencies-upload-documents-online); [myEquifax account guide](https://track.llccars.co.uk/how-to-manage-your-myequifax-account-a-complete-guide)

### Dispute flow (step by step)
1. Log in to myEquifax (or register).
2. Go to the Credit Report tab → request/view your credit report.
3. Select the item to dispute; choose a reason code from the dropdown.
4. Write a brief description of the error (free-text box; third-party walkthroughs advise ~2 sentences stating what appears, why it is wrong, and referencing the attachment).
5. Upload supporting documents via the **"Upload Documents"** / **"Add file"** button on the dispute screen.
6. Review and click **"Submit dispute."** — [House of Debt](https://houseofdebt.org/dispute-equifax-credit-report/); [The Credit People — Fix Equifax Errors](https://www.thecreditpeople.com/bureaus/how-to-fix-equifax-errors)

### Accepted file types and size limits
- **Formats:** PDF, JPG, JPEG, PNG, GIF, TIFF, BMP — [The Credit People](https://www.thecreditpeople.com/bureaus/how-do-i-upload-documents-to-equifax)
- **Per-file limit:** 5 MB each, non-encrypted, clearly legible — [The Credit People](https://www.thecreditpeople.com/bureaus/how-do-i-upload-documents-to-equifax); corroborated at 5 MB by [The Credit People — Fix Equifax Errors](https://www.thecreditpeople.com/bureaus/how-to-fix-equifax-errors) ("Each file must be under 5 MB")
- **Total limit / max document count:** **unverified — re-check live before building.** No public source found stating an Equifax total-size cap or a maximum number of attachments.
- **DOC/DOCX:** not listed among accepted formats — convert to PDF first.
- **Note:** Equifax's own help page confirms documents "may be helpful and, at times, required" but does not publish the format/size list on the public help page; the 5 MB figure above comes from third-party guides, not equifax.com. Treat as likely but confirm on the live upload screen.

### Can a dispute letter + evidence both be attached?
- The portal accepts supporting documents alongside the form fields; a multi-page PDF letter can be uploaded as one of the attachments. But the portal does **not** treat an uploaded letter as the dispute — the dispute is the selected item + reason code + short text. There is no "attach a letter instead of filling the form" path. **Unverified — re-check live before building** whether the upload step caps the number of files (and therefore whether letter + several evidence files all fit in one submission).

### Confirmation / receipt
- On-screen **confirmation number** (third-party reports describe a 10-digit confirmation code) plus an emailed PDF receipt; Equifax also periodically emails status updates until the investigation completes. Status can be checked by logging into myEquifax and clicking **"check status of a dispute"** — [Equifax help: Check Status of Credit Report Dispute](https://www.Equifax.com/personal/help/article-list/-/h/a/check-status-credit-report-dispute); [GetHuman](https://gethuman.com/customer-service/Equifax/how/How-Do-I-Dispute-Something-on-My-Credit-Report-with-Equifax/fKq)
- Investigation deadline: 30 days under the FCRA (up to 45 days in some circumstances) — [Equifax help](https://www.equifax.com/personal/help/article-list/-/h/a/correct-dispute-information-credit-reports)

### Automation / agent-operation blockers
- **Session timeouts:** Equifax surfaces "Session expired" errors and redirects to login; session timeout / cookie issues are a commonly reported failure mode — [Equifax login problems guide](http://bojackgo.bscs.org/equifax-login-problems-causes-and-fixes.html). Exact timeout length is **unverified — re-check live before building**.
- **Account lockouts:** repeated failed login attempts trigger temporary lockouts (reports say waiting 15–30 minutes usually clears it; password reset via emailed/SMS link lifts it). Users also report being locked out after as little as a second login with correct credentials, sometimes requiring a phone call to unlock — [myFICO Forums](https://ficoforums.myfico.com/t5/forums/forumtopicprintpage/board-id/generalcredit/message-id/303448/print-single-message/false/page/1); [The Credit People](https://www.thecreditpeople.com/bureaus/why-wont-equifax-show-my-report-online). An agent driving a session must avoid anything that looks like repeated login attempts.
- **Browser sensitivity:** login is reported to fail in one browser and work in another (users report switching browsers or using incognito fixes access); clearing cookies/cache is a standard fix — [myFICO Forums](https://ficoforums.myfico.com/t5/forums/forumtopicprintpage/board-id/generalcredit/message-id/303448/print-single-message/false/page/1). A headless/automated browser profile may behave differently from the user's normal browser — test in the user's real browser session, not a fresh automated profile.
- **Identity verification wall:** if knowledge-based authentication fails, the online flow locks and only mail/offline verification works — an agent cannot answer knowledge-based questions for the user and cannot bypass this. The user must complete verification themselves before the agent session starts.
- **CAPTCHA / named bot-detection vendor:** no public source found naming a specific CAPTCHA or bot-detection product on the Equifax dispute portal. **Unverified — re-check live before building.** (General anti-bot login monitoring is reported for Experian; see below. Do not assume Equifax has none.)

### Limits (per session / per day / items per dispute)
- **Items per dispute:** multiple items can be disputed in one submission (select each item, repeat the reason/description steps). No published per-day or per-session dispute cap found. **Unverified — re-check live before building.**

### Mail fallback (for the letter-first path)
- Equifax Information Services LLC, P.O. Box 740256, Atlanta, GA 30374-0256; phone (866) 349-5191 — [Client Dispute Manager Software](https://clientdisputemanagersoftware.com/how-to-dispute-credit-report-errors-with-equifax-experian-and-transunion/)

---

## 2. Experian

### Portal URL and access
- **Dispute portal:** https://www.experian.com/disputes (Experian's own FAQ names experian.com/dispute; the Dispute Center entry page is experian.com/disputes/main.html) — [Experian: Filing a Dispute](https://www.experian.com/blogs/ask-experian/acr-faqs/acr-filing-a-dispute); [Dispute Command walkthrough](https://disputecommand.com/start/learn/dispute-process/experian-dispute/)
- **Account creation / identity verification:** sign in to an Experian account or create one with name, address, date of birth, and Social Security number. Experian assigns a **report number** to each report pulled; the dispute flow asks for it — [Dispute Command](https://disputecommand.com/start/learn/dispute-process/experian-dispute/); [About Credit Cards — Experian dispute](https://aboutcreditcards.org/credit-building/credit-scores/experian-dispute-center)

### Dispute flow (step by step)
1. Open the dispute page; sign in or create the account the portal asks for.
2. Pull up your report or enter the report number from a saved copy.
3. Select the item to dispute and the reason that fits.
4. Add a short explanation in plain words (what is wrong, what the correct information is).
5. **Upload supporting documents** (in the Dispute Center, on computer or mobile).
6. Read any terms shown, review, and submit; save the confirmation number / screenshot the confirmation page. — [Dispute Command](https://disputecommand.com/start/learn/dispute-process/experian-dispute/); [Experian: How to Dispute Credit Report Information](https://integration.experian.com/blogs/ask-experian/credit-education/faqs/how-to-dispute-credit-report-information/)

### Accepted file types and size limits
- **Separate upload service (experian.com/upload):** Experian's own FAQ for its Document Upload Service states the size of **all uploaded documents within a session may not exceed 15 MB, up to five documents per session** — [Experian Document Upload Service FAQ](https://integration.experian.com/blogs/ask-experian/credit-education/faqs/experian-document-upload-service/). Note the same FAQ says this service is for *additional documentation to support a pending request* and that **initial dispute requests should not be submitted using this platform** — disputes go through the Dispute Center.
- **Dispute Center uploads:** third-party guides report **PDF, JPEG, PNG, GIF, BMP, TIFF; max 5 MB per document, 15 MB total per session, up to 5 documents** — [Wollit: Dispute Your Experian Credit Report](https://www.wollit.com/credit-disputes/experian). Experian's own dispute help page confirms documents can be added in the Dispute Center but does not publish the per-file limit on the public page — [Experian: Dispute Credit Report Information](https://www.experian.com/help/dispute-credit/?pc=sem_exp_adnet&cc=sem_exp_adnet_ad_b181703802123956545256957194380124551099). The 5 MB-per-file figure for the Dispute Center is therefore **third-party-sourced; re-check live before building**.
- **DOC/DOCX:** not accepted. Convert to PDF.
- **Filenames:** third-party guides advise short alphanumeric names (letters, numbers, underscores only) — [The Credit People — Experian upload](https://www.thecreditpeople.com/bureaus/how-to-upload-documents-for-experian-dispute). **Unverified against an official source.**

### Can a dispute letter + evidence both be attached?
- Yes, in principle: a multi-page PDF letter counts as one of the up-to-5 documents, alongside evidence files, within the 15 MB session total. Same caveat as Equifax — the letter is supporting material; the dispute itself is the portal's item + reason + short explanation. Note the 5-document cap means letter + evidence must fit in 5 files total; merge evidence into as few PDFs as possible.
- **Trap:** Experian's standalone upload service (experian.com/upload) must NOT be used to submit the initial dispute — it is only for adding documents to an already-pending request. Submitting the letter there alone does not file a dispute — [Experian Document Upload Service FAQ](https://integration.experian.com/blogs/ask-experian/credit-education/faqs/experian-document-upload-service/); [Experian upload terms](https://www.experian.com/consumer/upload/termsAndConditions)

### Confirmation / receipt
- Immediate **confirmation number** on submission plus a confirmation page; results tracked by logging into the Experian account → **Alerts section** (statuses: Open → Update → Dispute results ready) or the Dispute Center. Email alerts on status updates. Results also available in writing; if the report changed, an updated copy is sent — [Experian: How to Dispute Credit Report Information](https://integration.experian.com/blogs/ask-experian/credit-education/faqs/how-to-dispute-credit-report-information/); [LegalClarity](https://legalclarity.org/how-to-dispute-on-experian-online-mail-or-phone/)
- Investigation deadline: generally 30 days, up to 45 days if additional documentation is submitted after the investigation begins — [Experian: How to Dispute Credit Report Information](https://integration.experian.com/blogs/ask-experian/credit-education/faqs/how-to-dispute-credit-report-information/)

### Automation / agent-operation blockers
- **Bot detection (documented):** Experian's login system "incorporates machine learning algorithms to detect and prevent login attempts from automated bots" and "anti-bot and anti-scraping measures" that can flag legitimate users; unusual login attempts can trigger temporary account locks — [Bankio: Experian login issues](https://bankio.io/knowledge/why_cant_i_login_to_my_experian_account_and_how_can_i_fix_it.php). This is the clearest public evidence among the three bureaus that automated driving of a session risks being flagged. (Source is a third-party explainer, not Experian itself — but it is consistent with Experian's own fraud-prevention posture.)
- **2FA / user-presence blocker (observed by an agent-testing service):** CrawlDex marks the Experian credit-report freeze/dispute agent route as **blocked**, with the main observed blocker being **"2fa User Present"** — a human must be available before login, payment, identity, or final-submission steps. Based on 3 observations, low confidence, dated July 2026 — [CrawlDex: Experian credit report freeze or dispute](https://crawldex.com/sites/experian.com/finance_bills.credit_report_freeze_or_dispute). This is the single most relevant external data point for this lane: it suggests an agent can be stopped at login/identity/final-submit even in an already-logged-in session if Experian re-challenges.
- **Biometric login checks:** Experian is reported to use "advanced biometric authentication, including facial recognition and voice analysis" during login — [Bankio](https://bankio.io/knowledge/why_cant_i_login_to_my_experian_account_and_how_can_i_fix_it.php). If a biometric step appears mid-session, the agent cannot complete it; the user must be present. **Unverified against an official source.**
- **Terms of service:** Experian's online services include a binding arbitration clause for disputes related to the service — relevant to the product's legal posture, not a technical blocker — [LegalClarity](https://legalclarity.org/how-to-dispute-on-experian-online-mail-or-phone/)
- **Session timeout length:** **unverified — re-check live before building.**

### Limits (per session / per day / items per dispute)
- **Uploads:** max 5 documents / 15 MB total per session (see above).
- **Items per dispute:** multiple items selectable in one dispute session. No published per-day dispute cap found. **Unverified — re-check live before building.**

### Mail fallback
- Experian, Dispute by Mail, P.O. Box 4500, Allen, TX 75013; phone 1-888-397-3742 — [Experian: Filing a Dispute](https://www.experian.com/blogs/ask-experian/acr-faqs/acr-filing-a-dispute)

---

## 3. TransUnion

### Portal URL and access
- **Dispute portal:** TransUnion Service Center — https://service.transunion.com ; dispute entry https://www.transunion.com/credit-disputes/dispute-your-credit — [TransUnion blog: How to Dispute Your Credit Report](https://www.transunion.com/blog/credit-advice/how-to-dispute-your-credit-report?FBPAGE=&utm_medium=Social&utm_campaign=CNSM-23--F144061-Q3&utm_content=Blog-Post); [Client Dispute Manager Software](https://clientdisputemanagersoftware.com/how-to-dispute-credit-report-errors-with-equifax-experian-and-transunion/)
- **Account creation / identity verification:** create a free TransUnion Service Center account (name, SSN, date of birth); identity verified before proceeding. An existing username/password from a prior online dispute, freeze, or fraud alert may already work — [TransUnion blog](https://www.transunion.com/blog/credit-advice/how-to-dispute-your-credit-report?FBPAGE=&utm_medium=Social&utm_campaign=CNSM-23--F144061-Q3&utm_content=Blog-Post)

### Dispute flow (step by step)
1. Set up / log in to the free TransUnion Service Center account.
2. Navigate to the **Dispute tab** and click **"Start Request."**
3. Choose the first item to dispute; a new screen offers dispute reasons and a comments box.
4. After providing details for an account dispute, you get the option to **upload relevant supporting documents** (this is the attach step; there is a checkbox to mark a document as fraud-related, and identity-theft reports should be uploaded here).
5. To add more items, click **"Add Another Item"** and repeat; multiple items can be included in the same dispute request.
6. Submit. — [TransUnion blog](https://www.transunion.com/blog/credit-advice/how-to-dispute-your-credit-report?FBPAGE=&utm_medium=Social&utm_campaign=CNSM-23--F144061-Q3&utm_content=Blog-Post)

### Accepted file types and size limits
- **Formats (official):** JPG, JPEG, PDF, TIFF — "You can upload up to five documents for an online dispute and they should be JPG, JPEG, PDF or TIFF file types" — [TransUnion blog](https://www.transunion.com/blog/credit-advice/how-to-dispute-your-credit-report?FBPAGE=&utm_medium=Social&utm_campaign=CNSM-23--F144061-Q3&utm_content=Blog-Post)
- **Per-file / total size:** TransUnion's own pages do not state a size limit. Third-party guides report **up to five attachments totaling 5 MB** — [The Lenders Network](https://thelendersnetwork.com/transunion-dispute-address-phone-tips/); other third-party pages claim 5 MB per file / 20 MB total — [The Credit People — TransUnion upload](https://www.thecreditpeople.com/bureaus/how-do-i-upload-documents-to-transunion). **These conflict; size limit is unverified — re-check live on the upload screen before building.** The 5-file / JPG-JPEG-PDF-TIFF part is confirmed by TransUnion itself.
- **DOC/DOCX/PNG:** PNG is not in TransUnion's official list (JPG/JPEG/PDF/TIFF only) — do not rely on PNG. DOC/DOCX not accepted.
- **Not supported online at all:** document uploads for online **public-record disputes** and for updates to personal information (SSN, date of birth, name, address) — those must go by mail — [TransUnion blog](https://www.transunion.com/blog/credit-advice/how-to-dispute-your-credit-report?FBPAGE=&utm_medium=Social&utm_campaign=CNSM-23--F144061-Q3&utm_content=Blog-Post)

### Can a dispute letter + evidence both be attached?
- Yes, within the 5-document cap: the letter as one PDF + up to 4 evidence files. Same structural caveat as the other bureaus — the letter is supporting material, not the dispute itself. If the total-size limit is really 5 MB (per The Lenders Network), a multi-page letter + evidence could easily exceed it; keep the letter short and compress evidence PDFs.
- **Hard stop:** if the dispute is a public-record dispute or a personal-information correction, online upload is unavailable entirely — mail is the only route for the letter + evidence.

### Confirmation / receipt
- On-screen **confirmation number** after submit plus an **email receipt**; active and previous disputes visible in the Service Center; email notification when the investigation completes, then log in to review results and the updated report — [TransUnion blog](https://www.transunion.com/blog/credit-advice/how-to-dispute-your-credit-report?FBPAGE=&utm_medium=Social&utm_campaign=CNSM-23--F144061-Q3&utm_content=Blog-Post); [The Credit People — TransUnion upload](https://www.thecreditpeople.com/bureaus/how-do-i-upload-documents-to-transunion)
- Investigation deadline: most complete within two weeks; up to 30 days, and up to 45 days in some cases — [TransUnion blog](https://www.transunion.com/blog/credit-advice/how-to-dispute-your-credit-report?FBPAGE=&utm_medium=Social&utm_campaign=CNSM-23--F144061-Q3&utm_content=Blog-Post)

### Automation / agent-operation blockers
- **Single-session rule (official, biggest TransUnion-specific constraint):** "You need to complete your entire dispute transaction in one session. If you start your dispute request but can't finish it in a single session, go to the 'Review' page and print off your selections so you can add them more easily later." — [TransUnion Dispute Support Center FAQ](https://www.transunion.com/credit-disputes/credit-disputes-faq). There is no save-and-resume. An agent session that times out, crashes, or gets interrupted mid-dispute loses all progress; the agent must complete selection → reasons → comments → uploads → submit in one continuous run.
- **One open dispute at a time (official):** "You can only have one dispute open at a time through the online system. You can submit a new dispute request online after the investigation of your current dispute (and all of the items requested within it) is fully complete." — [TransUnion Service Center notice](https://service.transunion.com/dss/communicationPreferencesConfirmation.page). This is a hard product constraint: the system cannot file a second dispute for a user while one is pending; queue per user accordingly.
- **Identity authentication wall:** TransUnion will not let users skip knowledge-based authentication questions; failing them blocks online access and forces mail/phone — [ConsumerMojo](https://www.consumermojo.com/cant-get-credit-report-online-because-of-authentication/). Same implication as Equifax: the user must be authenticated before the agent session starts.
- **CAPTCHA / named bot-detection vendor:** no public source found. **Unverified — re-check live before building.**
- **Session timeout length:** not published; the single-session rule implies any timeout is fatal to the in-progress dispute. **Unverified — re-check live before building.**

### Limits (per session / per day / items per dispute)
- **Uploads:** max 5 documents per online dispute (official).
- **Open disputes:** one at a time (official — see above).
- **Items per dispute:** multiple items allowed in a single request via "Add Another Item." No published per-day cap found. **Unverified — re-check live before building.**

### Mail fallback
- TransUnion LLC, Consumer Dispute Center, P.O. Box 2000, Chester, PA 19016; phone (800) 916-8800 — [TransUnion Service Center](https://service.transunion.com/dss/communicationPreferencesConfirmation.page); [Client Dispute Manager Software](https://clientdisputemanagersoftware.com/how-to-dispute-credit-report-errors-with-equifax-experian-and-transunion/)

---

## 4. Comparison table

| | Equifax (myEquifax) | Experian (Dispute Center) | TransUnion (Service Center) |
|---|---|---|---|
| Portal | myequifax.com | experian.com/disputes | service.transunion.com |
| Formats (verified) | PDF, JPG/JPEG, PNG, GIF, TIFF, BMP (3rd-party) | PDF, JPEG, PNG, GIF, BMP, TIFF (3rd-party; upload-service FAQ confirms TIFF/PDF) | JPG, JPEG, PDF, TIFF (**official**) |
| Per-file limit | 5 MB (3rd-party) | 5 MB (3rd-party) | **Unverified — conflicting 3rd-party claims (5 MB total vs 5 MB/file)** |
| Total / count cap | **Unverified** | 15 MB total, max 5 docs/session (official for upload service; 3rd-party for Dispute Center) | Max 5 docs (official); total size unverified |
| Upload step | "Upload Documents" / "Add file" during dispute | Upload step after reason + explanation | Upload option after dispute details, per item |
| Letter as primary submission? | No — form is the dispute; letter is an attachment | No — same; and don't use experian.com/upload for the initial dispute | No — same; no upload at all for public-record / personal-info disputes |
| Confirmation | Confirmation number (reported 10-digit) + emailed PDF receipt | Confirmation number + confirmation page; status in Alerts | Confirmation number + email receipt |
| Status check | myEquifax → "check status of a dispute" | Experian account → Alerts / Dispute Center | Service Center → active/previous disputes |
| Save-and-resume? | **Unverified** | **Unverified** | **No — must finish in one session (official)** |
| Open disputes at once | **Unverified** | **Unverified** | **One at a time (official)** |
| Investigation window | 30 days (up to 45) | 30 days (up to 45) | ~2 weeks typical; up to 30–45 days |

---

## 5. annualcreditreport.com — dispute routing

- **What it is:** the only federally authorized site for free weekly credit reports from all three bureaus — [HowVida](http://howvida.com/us/how-to-check-your-credit-report/) (weekly reports free; identity verified per bureau with knowledge-based questions).
- **Can you dispute from annualcreditreport.com itself?** No. It is a report-*retrieval* portal, not a dispute portal. Disputes are filed separately with each bureau that shows the error.
- **How it routes you:** while viewing a report online, there is a **dispute button near the top of the report** that starts the bureau's own dispute process ("If you find an error while viewing your credit report online, you can dispute it by clicking the dispute button near the top of the report. Otherwise, you'll need the credit bureau contact information") — [Credit Sesame](https://www.creditsesame.com/blog/credit/credit-bureau-guide-what-the-differences-are-between-equifax-transunion-experian/). For TransUnion specifically: "The simplest way to file a TransUnion dispute is to click through the dispute process while viewing your report online" — same source.
- **Implication for the attach flow:** annualcreditreport.com is useful as the *report source* (pull the report, identify the item, get the report/confirmation number some portals ask for), but the dispute itself always happens on the bureau's own site. The agent flow should treat ACR as step 0 (fetch report), not as a dispute venue. Whether the ACR "dispute button" deep-links into a logged-in bureau session or just opens the bureau's homepage is **unverified — re-check live before building**; do not assume session continuity across the handoff.

---

## 6. CFPB complaint attachment flow

- **Portal:** https://www.consumerfinance.gov/complaint/ — [CFPB: Submit a complaint](https://www.consumerfinance.gov/complaint/)
- **Account:** you provide name, email, and phone number to create a secure CFPB account; address is also required (the company cannot respond without it). Complaints about credit reporting require that you **first disputed directly with the credit reporting agency** (15 U.S.C. 1681i(a) & (e)) — the CFPB page states this explicitly — [CFPB: Submit a complaint](https://www.consumerfinance.gov/complaint/)
- **Flow:** 5 steps — (1) complaint submitted, (2) CFPB routes it to the company, (3) company responds (generally within 15 days; up to 60 in some cases), (4) complaint published (de-identified) in the public Consumer Complaint Database, (5) consumer review — 60 days to give feedback on the company's response. Status checked at portal.consumerfinance.gov; email updates sent — [CFPB: Submit a complaint](https://www.consumerfinance.gov/complaint/)
- **Attachments:**
  - **Page limit: 50 pages total** — "Attach documents that support the facts like account statements and communications with the company. Limit: 50 pages" — [CFPB: Submit a complaint](https://www.consumerfinance.gov/complaint/); corroborated by [Bankrate](https://www.bankrate.com/banking/how-to-file-a-complaint-with-the-cfpb/)
  - **File formats / per-file size:** the CFPB intake form accepts **all file formats except .dll, .dmg, .exe and .msi, up to 10 MB per file**; uploads are virus-scanned and deleted if infected — [CFPB Consumer Response Intake Form, OMB No. 3170-0011](https://omb.report/icr/202108-3170-003/doc/original/114423301.pdf). A secondary source reports the live intake page allows **up to 100 MB per file** — [CreditRefresh](https://creditrefresh.ai/blog/do-you-have-to-dispute-first-before-filing-a-cfpb-complaint). The 10 MB figure comes from the official intake-form documentation; the 100 MB figure is third-party. **Treat 10 MB per file as the safe design limit; re-check live before building.**
  - A multi-page PDF dispute letter + evidence fits comfortably within the 50-page cap if kept tight; the CFPB form is far more letter-friendly than any bureau portal (it accepts narrative + attachments as the complaint itself).
- **Confirmation / receipt:** email updates + status check via the CFPB consumer portal (portal.consumerfinance.gov). A complaint reference/case number is issued on submission — **exact confirmation format unverified from a public page; re-check live before building**.
- **One-shot rule:** "You generally can't submit a second complaint about the same problem" — gather everything before submitting — [CFPB: Submit a complaint](https://www.consumerfinance.gov/complaint/)
- **Automation note:** the CFPB form is a standard government web form with account creation; no public source found describing CAPTCHA or bot detection on it. **Unverified — re-check live before building.** The 50-page / one-complaint-per-problem rules make it the most agent-friendly of the four venues *after* the bureau dispute is filed, but it is an escalation channel, not a substitute for the bureau dispute.

---

## 7. Automation blockers — ranked assessment for the attach flow

1. **Identity re-challenge / 2FA mid-session (Experian — strongest documented signal).** CrawlDex marks Experian's freeze/dispute agent route **blocked**, main blocker "2fa User Present" (July 2026, 3 observations, low confidence) — [CrawlDex](https://crawldex.com/sites/experian.com/finance_bills.credit_report_freeze_or_dispute). Experian also publicly runs ML-based bot-login detection and anti-bot/anti-scraping measures, with temporary locks on unusual logins — [Bankio](https://bankio.io/knowledge/why_cant_i_login_to_my_experian_account_and_how_can_i_fix_it.php). **Design rule: the user must be present (or at least reachable) during the attach run for Experian; never assume a logged-in session stays unchallenged.**
2. **TransUnion's no-save, one-session, one-dispute rules.** The dispute must be completed in a single session with no save-and-resume, and only one dispute may be open at a time — both official TransUnion statements — [TransUnion FAQ](https://www.transunion.com/credit-disputes/credit-disputes-faq); [TransUnion Service Center](https://service.transunion.com/dss/communicationPreferencesConfirmation.page). Any interruption (timeout, CAPTCHA, crash, re-login prompt) loses the whole in-progress dispute. The agent run must be atomic: all files pre-staged, all field values pre-decided, submit in one pass.
3. **Knowledge-based authentication walls (all three).** Failing identity questions locks the online flow and forces mail/phone verification. The agent cannot answer these; the user must be authenticated *before* the agent session begins. If a bureau re-asks mid-flow, the run stops.
4. **Session timeouts (all three; Equifax explicitly).** Equifax "Session expired" redirects are commonly reported — [Equifax login problems guide](http://bojackgo.bscs.org/equifax-login-problems-causes-and-fixes.html). Exact timeout durations for all three bureaus are **unverified**. Long uploads or slow agent step pacing could trip them; keep runs fast and pre-stage files.
5. **Account lockouts from unusual access patterns (Equifax, Experian).** Repeated login attempts and unusual logins trigger temporary locks; Equifax users report lockouts even on a second login with correct credentials — [myFICO Forums](https://ficoforums.myfico.com/t5/forums/forumtopicprintpage/board-id/generalcredit/message-id/303448/print-single-message/false/page/1). The agent must never re-login, never retry logins, and operate strictly inside the user's already-authenticated browser session.
6. **Browser-profile sensitivity (Equifax).** Login works in one browser and fails in another; incognito/cookie-clearing is a standard fix — [myFICO Forums](https://ficoforums.myfico.com/t5/forums/forumtopicprintpage/board-id/generalcredit/message-id/303448/print-single-message/false/page/1). Drive the user's *real* browser profile/session; a fresh headless profile is the highest-risk configuration.
7. **No named CAPTCHA vendor found for any bureau portal.** Absence of public evidence is not evidence of absence — **unverified for all three; re-check live before building**. Assume a challenge *can* appear and build a human-handoff pause into the flow.
8. **Portal structure vs. the letter.** The deepest product constraint is not technical: all three portals treat the *form* as the dispute and uploads as supporting evidence. A letter-first strategy cannot be executed purely through the portals; the letter rides along as one attachment (consuming one of 5 slots and part of the size budget). Certified mail remains the letter-first channel.

## 8. What could NOT be verified (re-check live before building)

- Equifax: max number of attachments; total upload size cap; per-file limit from an official source (5 MB is third-party only); session timeout duration; whether a dispute can be saved mid-way; per-day dispute cap; any CAPTCHA/bot-detection vendor.
- Experian: Dispute Center per-file limit from an official source (5 MB is third-party only; the 15 MB / 5-doc figures are official but for the separate upload service); session timeout duration; per-day dispute cap; whether a dispute can be saved mid-way.
- TransUnion: any file-size limit from an official source (third-party claims conflict: 5 MB total vs 5 MB/file/20 MB total); session timeout duration; per-day dispute cap; any CAPTCHA/bot-detection vendor.
- annualcreditreport.com: whether its in-report dispute button deep-links into an authenticated bureau session or just opens the bureau homepage.
- CFPB: exact confirmation-number format on submission; whether the live per-file limit is 10 MB (intake-form docs) or 100 MB (third-party report); any CAPTCHA/bot detection on the complaint form.
- All portals: exact current button labels and screen order — portals change screens often (Dispute Command's own warning, Sept 2026 sources). The flow descriptions above are structural, not pixel-exact.

## 9. Sources

- Equifax help — Correct or Dispute Information on Credit Report: https://www.equifax.com/personal/help/article-list/-/h/a/correct-dispute-information-credit-reports
- Equifax help — Check Status of Credit Report Dispute: https://www.Equifax.com/personal/help/article-list/-/h/a/check-status-credit-report-dispute
- The Credit People — How Do I Upload Documents to Equifax: https://www.thecreditpeople.com/bureaus/how-do-i-upload-documents-to-equifax
- The Credit People — How to Fix Equifax Errors: https://www.thecreditpeople.com/bureaus/how-to-fix-equifax-errors
- House of Debt — How to dispute your credit report with Equifax: https://houseofdebt.org/dispute-equifax-credit-report/
- GetHuman — How Do I Dispute Something on My Credit Report with Equifax: https://gethuman.com/customer-service/Equifax/how/How-Do-I-Dispute-Something-on-My-Credit-Report-with-Equifax/fKq
- Equifax login problems guide: http://bojackgo.bscs.org/equifax-login-problems-causes-and-fixes.html
- myEquifax account guide: https://track.llccars.co.uk/how-to-manage-your-myequifax-account-a-complete-guide
- myFICO Forums — MyEquifax lockout: https://ficoforums.myfico.com/t5/forums/forumtopicprintpage/board-id/generalcredit/message-id/303448/print-single-message/false/page/1
- The Credit People — Why Won't Equifax Show My Report Online: https://www.thecreditpeople.com/bureaus/why-wont-equifax-show-my-report-online
- Experian — Filing a Dispute: https://www.experian.com/blogs/ask-experian/acr-faqs/acr-filing-a-dispute
- Experian — Document Upload Service FAQ: https://integration.experian.com/blogs/ask-experian/credit-education/faqs/experian-document-upload-service/
- Experian — Dispute Credit Report Information: https://www.experian.com/help/dispute-credit/?pc=sem_exp_adnet&cc=sem_exp_adnet_ad_b181703802123956545256957194380124551099
- Experian — How to Dispute Credit Report Information: https://integration.experian.com/blogs/ask-experian/credit-education/faqs/how-to-dispute-credit-report-information/
- Experian — upload terms and conditions: https://www.experian.com/consumer/upload/termsAndConditions
- Experian dispute form (mail/digital upload): https://www.experian.com/blogs/ask-experian/wp-content/themes/exp/pdf/dispute-form.pdf
- Dispute Command — Experian Online Dispute walkthrough: https://disputecommand.com/start/learn/dispute-process/experian-dispute/
- Wollit — Dispute Your Experian Credit Report: https://www.wollit.com/credit-disputes/experian
- The Credit People — How to Upload Documents for Experian Dispute: https://www.thecreditpeople.com/bureaus/how-to-upload-documents-for-experian-dispute
- LegalClarity — How to Dispute on Experian: https://legalclarity.org/how-to-dispute-on-experian-online-mail-or-phone/
- About Credit Cards — How to Dispute Errors on Your Experian Credit Report: https://aboutcreditcards.org/credit-building/credit-scores/experian-dispute-center
- CrawlDex — Experian credit report freeze or dispute agent route: https://crawldex.com/sites/experian.com/finance_bills.credit_report_freeze_or_dispute
- Bankio — Why can't I login to my Experian account: https://bankio.io/knowledge/why_cant_i_login_to_my_experian_account_and_how_can_i_fix_it.php
- TransUnion blog — How to Dispute Your Credit Report: https://www.transunion.com/blog/credit-advice/how-to-dispute-your-credit-report?FBPAGE=&utm_medium=Social&utm_campaign=CNSM-23--F144061-Q3&utm_content=Blog-Post
- TransUnion — Credit Dispute Support Center / FAQ: https://www.transunion.com/credit-disputes/credit-disputes-faq
- TransUnion Service Center notice (one dispute at a time): https://service.transunion.com/dss/communicationPreferencesConfirmation.page
- The Lenders Network — TransUnion dispute: https://thelendersnetwork.com/transunion-dispute-address-phone-tips/
- The Credit People — How Do I Upload Documents to TransUnion: https://www.thecreditpeople.com/bureaus/how-do-i-upload-documents-to-transunion
- ConsumerMojo — Can't Get Credit Report Online Because of Authentication: https://www.consumermojo.com/cant-get-credit-report-online-because-of-authentication/
- Client Dispute Manager Software — How to Dispute Credit Report Errors: https://clientdisputemanagersoftware.com/how-to-dispute-credit-report-errors-with-equifax-experian-and-transunion/
- About Credit Cards — How to Upload Documents to Credit Reporting Agencies Online: https://www.aboutcreditcards.org/credit-building/credit-scores/credit-report-agencies-upload-documents-online
- Credit Sesame — Credit Bureau Guide: https://www.creditsesame.com/blog/credit/credit-bureau-guide-what-the-differences-are-between-equifax-transunion-experian/
- HowVida — How to Check Your Credit Report for Free: http://howvida.com/us/how-to-check-your-credit-report/
- CFPB — Submit a complaint: https://www.consumerfinance.gov/complaint/
- CFPB Consumer Response Intake Form (OMB 3170-0011): https://omb.report/icr/202108-3170-003/doc/original/114423301.pdf
- Bankrate — How to File a Complaint With the CFPB: https://www.bankrate.com/banking/how-to-file-a-complaint-with-the-cfpb/
- CreditRefresh — Must You Dispute Before Filing a CFPB Complaint: https://creditrefresh.ai/blog/do-you-have-to-dispute-first-before-filing-a-cfpb-complaint
