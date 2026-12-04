# Lane 5 — Credit Report Upload + Ingestion

**Project:** Consumer Law Dispute OS
**Researched:** 2026-12-04 (all source checks dated to this day)
**Status:** Research only. Nothing was sent, published, signed up for, or paid for.
**Scope:** How a user obtains their three bureau reports, what the reports contain, what fields to extract, which parsing tools exist, how parsed items map to claims in the Firestore claims database (`consumer-law-db`, 8 ranked claims), and how to handle the PII inside the reports.

> **Source rule used throughout:** every factual claim carries a source URL. Anything that could not be verified from a public page is marked **unverified** rather than guessed.

---

## 1. How a user gets their reports

### The only authorized source

**AnnualCreditReport.com** is the only website authorized by federal law to provide the free credit reports consumers are entitled to. It is run jointly by the three nationwide bureaus — Equifax, Experian, and TransUnion — and is the source the FTC points consumers to.

- FTC, "Free Credit Reports": https://consumer.ftc.gov/articles/free-credit-reports
- CFPB, "How do I get a free copy of my credit reports?": https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/answers/key-terms/ (CFPB credit-report answers hub; the free-report answer is on this page family)
- AnnualCreditReport.com itself: https://www.annualcreditreport.com

Three official request channels exist (FTC):

| Channel | How | Turnaround |
|---|---|---|
| Online | AnnualCreditReport.com | Immediate access after identity verification |
| Phone | 1-877-322-8228 | Mailed within 15 days |
| Mail | Annual Credit Report Request Form → Annual Credit Report Request Service, P.O. Box 105281, Atlanta, GA 30348-5281 | Mailed within 15 days |

Source: https://consumer.ftc.gov/articles/free-credit-reports

### Frequency — weekly (permanent) + annual (statutory)

- **Weekly, permanent:** "All three nationwide credit bureaus have permanently extended a program that lets you check your credit report from each once a week for free at AnnualCreditReport.com." The weekly program began as a temporary COVID-19 measure in 2020, was extended twice, and was made permanent in October 2023.
  - Source: https://consumer.ftc.gov/articles/free-credit-reports
  - Source: https://consumer.ftc.gov/consumer-alerts/2023/10/you-now-have-permanent-access-free-weekly-credit-reports
- **Annual, statutory floor:** the Fair Credit Reporting Act (FCRA), 15 U.S.C. § 1681j, requires each nationwide bureau to give a consumer one free copy of their report every 12 months. The weekly program is a voluntary bureau commitment on top of that floor — it could theoretically be scaled back, but as of 2026-12-04 it remains in place.
  - Source: https://consumer.ftc.gov/articles/free-credit-reports
- **Extra free reports in special situations** (adverse action within 60 days, fraud alert / identity theft, unemployment with a job application planned within 60 days, public-welfare assistance, state-law entitlements). Source: https://consumer.ftc.gov/articles/free-credit-reports
- **Equifax extra:** Equifax offers six additional free reports every 12 months through December 31, 2026 (in addition to the weekly program). Source: https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/how-to-rebuild-your-credit/ — **note:** this Equifax six-extra offer expires 2026-12-31; do not rely on it after that date.
- **Cost ceiling if free entitlements are exhausted:** a bureau may charge no more than $16.00 for a report in 2026 (Regulation V, Appendix O, as amended at 90 FR 57888, effective 2026-01-01). Source: cited in https://thebayareabrief.com/articles/cfpb-how-to-get-free-credit-reports-annualcreditreport-weekly-nov-21-2026 — **secondary source; the $16.00 figure itself is unverified against the Federal Register directly.**

### What format the downloaded reports come in — per bureau

There is **no single "Download PDF" button** on AnnualCreditReport.com. The flow hands the user off to each bureau's own site, where the report is displayed as an **online (HTML) view**. The user must save it themselves before leaving, because the one-time view expires and the report cannot be re-pulled until the next week.

- **Equifax:** the report opens in the browser with a "Print Credit Report" button (printer icon, top right). The browser print dialog is used with Destination set to **"Save as PDF"**. Reports are long — 70+ pages is normal for a full file. Equifax warns before the user navigates away that the report cannot be retrieved again for another week.
  - Source: https://www.solidcredit.com/download-credit-reports-guide
- **Experian:** same pattern — online view after identity verification (email/phone + text/call verification), then save/print before closing the session. **Unverified:** whether Experian's ACR view has its own named print button or relies on the browser print function; no public page confirmed the exact Experian button label as of 2026-12-04.
- **TransUnion:** same pattern — online view, save/print before closing. **Unverified:** TransUnion's exact on-screen save/print control label on the ACR flow.
- **General guidance (all three):** "Save a copy or print each report before you close the session" and "If you used the online portal to access your reports, we suggest saving them as PDFs or printing them out."
  - Source: https://www.moneyfit.org/how-to-guides/credit-reports/how-to-get-your-free-credit-report/
  - Source: https://www.ussfcu.org/media-center/senate-cents-a-financial-wellness-blog/blog-detail.html?cId=82784&title=how-to-get-your-free-credit-reports-from-the-major-credit-bureaus

**Practical consequences for the Dispute OS upload flow:**

1. The file the user uploads will almost always be a **browser "Print to PDF"** of the bureau's HTML report — i.e. a **born-digital PDF with a real text layer** (good for text extraction), but with **browser print formatting**: no ruled tables in most sections, variable page breaks, headers/footers repeated per page, and layout that differs by browser and by bureau.
2. Phone/mail requests produce **paper reports** delivered by post. If the user photographs or scans those, the upload is a **scanned/image PDF with no text layer** and needs OCR (see §4).
3. Reports obtained from third-party apps (Credit Karma, bank apps, bureau monitoring products) are **not** the same file: they are summaries/reformattings, often omit soft inquiries, sometimes omit full account numbers and full payment history, and may not show the bureau's own "date of first delinquency" or "date reported" fields. **The system should instruct users to upload the AnnualCreditReport.com PDFs, not app exports.** (This recommendation is our design judgement; the fact that Credit Karma shows TransUnion/Equifax reports is documented at https://www.creditkarma.com/credit/i/get-copy-credit-report.)
4. **Reports do NOT include credit scores.** The free ACR reports contain the underlying account/payment histories but generally no score. Source: https://creditvana.com/free-credit-report
5. **File naming:** instruct users to name files `<bureau>-<YYYY-MM-DD>.pdf` (e.g. `equifax-2026-12-04.pdf`) so the bureau and pull date are recoverable from the filename even if the PDF metadata is stripped. This is a design recommendation, not a sourced fact.

---

## 2. What each bureau's report PDF contains — section by section

All three bureaus cover the same five building blocks, but **order, section names, and field labels differ**. Sources for the common structure:

- Experian, "What to Look for When You Review Your Credit Report": https://stg1.experian.com/blogs/ask-experian/what-to-look-for-when-you-review-your-credit-report/
- Experian via Capital One, "What Is an Experian Credit Report?": https://www.capitalone.com/learn-grow/money-management/experian-credit-report/
- TransUnion, "TransUnion Credit Report User Guide": https://www.transunion.com/docs/rev/business/clientResources/HowToReadCreditReport.pdf
- CFPB, "Understand your credit report" handout: https://files.consumerfinance.gov/f/documents/cfpb_understand_your_credit_report_handout.pdf

### 2.1 Equifax (ACR print-to-PDF)

Typical order in the consumer-facing ACR printout (assembled from the sources below; the exact ACR print layout is **unverified** against a live sample — see §7):

1. **Header / report identification** — bureau name and address, phone, date the report was generated.
2. **Personal Information** — consumer name, SSN (masked/partial), up to three addresses, date of birth, telephone number. Employment information may appear alongside (company name, date hired, occupation).
3. **Report Summary** — total number of trades, current trades, past-due/negative trades, accounts in collections or public records, total amount owed, number of inquiries.
4. **Collections** — collection agency name, kind-of-business designator, account number with the agency, balance, date.
5. **Public Records** — bankruptcies, liens, civil judgments (note: under the National Consumer Assistance Plan, tax liens and civil judgments were removed from the three bureaus' files in 2018; bankruptcy is now effectively the only public record — see §2.4).
6. **Trade Lines / Accounts** — creditor name (left), credit/balance information (center), payment history (right): date opened, high credit/limit, current balance, minimum payment, status, payment-history grid.
7. **Inquiries** — who pulled the file and when.
8. **Consumer statement / dispute information** — any consumer statement on file, plus dispute rights.

Sources: https://dealers-insurance.com/reading_an_equifax_credit_report.php (older Equifax layout, 2003-era sample — field names may have changed; use as a structural guide only); https://borrowell.com/download-credit-report (Equifax Canada PDF: 5 sections — Personal Information, Credit Information, Public Records, Collections, Credit Inquiries — **Canadian** format, not the US ACR format; cited only for section taxonomy).

### 2.2 Experian (ACR print-to-PDF)

Experian's consumer report is the most explicitly documented of the three. Order:

1. **Personal Information** — name and name variations (including former/married names and nicknames), year of birth, current and past addresses, phone numbers, employers reported, spouse/co-applicant name, personal statement (e.g. fraud alert, credit freeze).
2. **Personal Statements** — statements the consumer asked Experian to include.
3. **Potentially Negative Items** — accounts with late payments, collections, or public records, grouped together up front (this split is distinctive to Experian).
4. **Accounts in Good Standing** — current accounts with no reported problems.
5. **Credit Inquiries** — hard inquiries (applications) and soft inquiries (own checks, pre-screening, account reviews), each with inquirer name and date.
6. **Informational messages + summary of rights under the FCRA.**

Each tradeline shows: creditor name, partially masked account number, account type (revolving / installment / mortgage / other), date opened, current status, month-by-month payment history (status codes), credit limit or original loan amount, current balance, responsibility type (individual / joint / authorized user), and amount past due / monthly payment.

Sources: https://www.capitalone.com/learn-grow/money-management/experian-credit-report/ ; https://legalclarity.org/how-to-read-an-experian-credit-report-and-spot-errors/ (cites Experian's own sample report); https://stg1.experian.com/blogs/ask-experian/what-to-look-for-when-you-review-your-credit-report/

### 2.3 TransUnion (ACR print-to-PDF)

TransUnion's own user guide (for its print-image format) lists five standard information types, in this order:

1. **Identifying Information** — subject name, SSN, birth date, also-known-as names, telephone, current and former addresses, current employer/position/hire date.
2. **Public Records** — type, court, location, date, liability, docket/reference number, status (bankruptcy is the only public record now reported).
3. **Collections** — subname (collector), subcode, ECOA code, date opened/closed, amount placed, creditor, account number, verified date, balance, remarks, MOP (manner of payment) code.
4. **Trades (Credit History)** — subscriber, account number, ECOA, date opened, high credit, credit limit, balance, past due, monthly payment, MOP, payment-history grid, date verified.
5. **Inquiries** — inquirer name, date, type.

Plus optional sections: special messages (fraud alerts, ID-mismatch alerts, OFAC screen), model profile / score (not in free ACR reports), credit summary totals, consumer statement, inquiry analysis.

Source: https://www.transunion.com/docs/rev/business/clientResources/HowToReadCreditReport.pdf (TransUnion's own guide, 2011/2015 — the print-image format; the consumer ACR web printout re-uses the same field vocabulary but re-flows it. The exact ACR web layout is **unverified**.)

### 2.4 Layout differences that matter for parsing

| Feature | Equifax | Experian | TransUnion |
|---|---|---|---|
| Negative items | Mixed into tradelines/collections sections | **Split out first** under "Potentially Negative Items", then "Accounts in Good Standing" | Grouped under Public Records / Collections / Trades; negative trades flagged by MOP/status codes |
| Payment history | Grid at right of each tradeline | Month-by-month code string under each account | MOP code + payment grid per trade |
| Inquiries | One list | Hard vs soft split | One list with type codes |
| Public records | Bankruptcy only in practice | Bankruptcy only in practice | Bankruptcy only in practice |
| Personal info | SSN + DOB + up to 3 addresses | Name variants, birth **year** (not full DOB in some views), SSN variations | Full DOB, SSN, AKA names, employer |
| Summary block | "Report Summary" counts near top | Informational messages + rights at end | "Credit Summary" totals (revolving/installment/mortgage aggregates) |

**Public records note:** bankruptcy is now the only public record that appears on a credit report. Chapter 7 stays up to 10 years from filing; Chapter 13 up to 7 years. Tax liens and civil judgments were removed under the National Consumer Assistance Plan (completed 2018). Sources: https://stg1.experian.com/blogs/ask-experian/what-to-look-for-when-you-review-your-credit-report/ ; https://www.capitalone.com/learn-grow/money-management/experian-credit-report/

**Inquiry retention:** hard inquiries stay on reports for up to 2 years; only hard inquiries can affect scores. Soft inquiries are visible only to the consumer. Source: https://www.experian.com/blogs/ask-experian/is-my-rental-history-on-my-credit-report/

**Key parser implication:** there is no common schema across the three bureaus. The ingestion layer needs **three bureau-specific section detectors** (by heading text) plus a **normalizer** that maps each bureau's field labels into one canonical item model. A commercial analogue that does exactly this normalization is CRS One's "CRS Standard Format" (one schema across all three bureaus) — https://crscreditapi.com/products/crsone — cited here as proof the problem is real and as a reference for what a normalized schema looks like; CRS is a paid, credentialed bureau API, not an open-source parser, and is **not** a recommended dependency for this system.

---

## 3. Fields to extract per section

### 3.1 Personal information

| Field | Notes |
|---|---|
| Full legal name | As printed |
| Name variants / AKA / former names | Each variant separately — a name the user never used is a mixed-file signal |
| Current address | Street, city, state, ZIP |
| Prior addresses | Each with date range if shown |
| Date of birth | Full DOB (TransUnion/Equifax) or birth year (Experian views vary) |
| SSN | **Masked on the report itself** (typically last 4 only, e.g. XXX-XX-1234). Store only the last 4, never a full SSN — the report should never contain a full SSN in the first place; if OCR misreads one in, redact it (see §6) |
| Phone numbers | As listed |
| Employers | Current and former, with hire/separation dates if shown |
| Spouse / co-applicant name | If present |
| Personal statements / fraud alerts / freezes | Free-text; extract verbatim — a fraud alert or freeze that is missing or wrongly stated is itself a dispute fact |
| Report generation date + bureau | From the header; needed to compute obsolescence deadlines |

Source for field list: https://www.capitalone.com/learn-grow/money-management/experian-credit-report/ ; https://stg1.experian.com/blogs/ask-experian/what-to-look-for-when-you-review-your-credit-report/

### 3.2 Tradelines (accounts)

Per account, extract:

| Field | Why it matters |
|---|---|
| Creditor / subscriber name | Identity of the furnisher |
| Account number (masked) | As printed (partial); store masked only |
| Account type | Revolving / installment / mortgage / open / collection |
| Responsibility | Individual / joint / authorized user / co-signer — an authorized-user account the user never agreed to is disputable |
| Date opened | Age of account; also anchors obsolescence |
| **Date of first delinquency (DOFD)** | **The single most important date in the file.** Anchors the 7-year + 180-day reporting clock (15 U.S.C. § 1681c(c)(1)). Often labelled "Date of First Delinquency", "DOFD", or (TransUnion) inferred from the delinquency history. **Unverified:** whether all three ACR printouts label DOFD explicitly — Experian's sample report shows it; Equifax/TransUnion labelling could not be confirmed from public pages. |
| Date of last activity / last payment | Used by collectors to imply a newer debt; does **not** restart the clock |
| Date reported / date verified | Freshness of the furnisher's data |
| High credit / original loan amount | |
| Credit limit (revolving) | Wrong limit → wrong utilization → inaccuracy claim |
| Current balance | |
| Amount past due | |
| Monthly payment | |
| Status | Current / 30/60/90 days late / charged off / collection / closed / paid |
| Payment history grid | Month-by-month codes (e.g. 30/60/90/120 late, OK/current, CO charge-off, ND no data). Extract as a dated sequence, not a blob — individual late marks are individually disputable |
| "Account in dispute" / dispute flag | Presence or absence — absence after a dispute was filed is the § 1681s-2(a)(3) / § 1681i failure-to-mark claim |
| Date account scheduled to fall off / "on record until" | Some bureaus print an estimated removal date; if present, extract it — it is the bureau's own admission of the obsolescence date |
| Remarks / comments | Free-text furnisher remarks |

Source for tradeline field list: https://legalclarity.org/how-to-read-an-experian-credit-report-and-spot-errors/ ; https://www.myconsumerfinance.com/guides/how-to-read-a-credit-report-section-by-section/ ; https://files.consumerfinance.gov/f/documents/cfpb_understand_your_credit_report_handout.pdf

### 3.3 Inquiries

Per inquiry, extract:

| Field | Notes |
|---|---|
| Inquirer name | The company that pulled the file — **this is the exhibit** for an unauthorized-inquiry claim |
| Date of inquiry | |
| Hard vs soft | Hard = application for credit/services; soft = own check, pre-screen, account review. Only hard inquiries affect scores and are visible to other creditors |
| Permissible-purpose indicator | The report itself does **not** state the purpose. The system must infer: match the inquirer against the user's known applications/accounts. An inquirer the user has no relationship with = candidate § 1681b violation. There is no field on the report that proves purpose — the claim is built by the *absence* of any relationship, plus the user's declaration |
| Inquiry type code | Bureau-specific codes where present |

Source: https://stg1.experian.com/blogs/ask-experian/what-to-look-for-when-you-review-your-credit-report/ ; https://www.capitalone.com/learn-grow/money-management/experian-credit-report/

### 3.4 Negative items (collections, charge-offs, late payments, public records)

| Item type | Fields to extract |
|---|---|
| Collection account | Collector name, original creditor name, account number (masked), date opened (with collector), **date of first delinquency on the original account**, amount placed for collection, current balance, status, date verified |
| Charge-off | Original creditor, charge-off date, balance, DOFD |
| Late payments | Creditor, each late mark with its month/year and severity (30/60/90/120) |
| Bankruptcy (public record) | Court, chapter (7/13), filing date, discharge/dismissal date, case/reference number, liability amount |
| Duplicate accounts | Same debt appearing twice (original creditor + collector, or two collectors) — extract both and flag as a possible duplicate-reporting inaccuracy |

**Cross-bureau comparison fields (the real power of tri-bureau ingestion):** for the same account across two or three reports, compare balance, status, DOFD, and date reported. A DOFD that differs between bureaus for the same account is direct evidence of re-aging or furnisher inconsistency. A balance that differs is direct evidence of inaccuracy. The ingestion model should key accounts by (creditor name + masked account number) and store per-bureau values side by side.

---

## 4. Parsing tools / libraries

No open-source project was found that parses **US bureau credit reports** (Equifax/Experian/TransUnion consumer PDFs) into structured data. The search surfaced one mock-data generator (`kiranbatchu/creditreport`, a FastAPI app that *generates* synthetic bureau-formatted reports — https://deepwiki.com/kiranbatchu/creditreport/2-api-reference) and several bank/credit-card *statement* parsers (e.g. `ccparse`, TD Visa statements only — https://pypi.org/project/ccparse/), but **no credit-report-specific parser**. This system will need its own bureau-specific parsers built on the general-purpose tools below. That finding is itself a deliverable: budget for custom parser development and a regression corpus of (redacted) sample reports.

**Recommendation (from the tool comparison):** PyMuPDF for fast first-pass text extraction + page rendering, pdfplumber for the hard parts (payment-history grids, multi-column tradeline blocks) where word coordinates matter, OCRmyPDF + Tesseract as the scanned-PDF fallback. Tabula/Camelot are optional for any genuinely tabular sub-sections but are unlikely to be the primary path, because browser print-to-PDF reports are mostly *not* ruled tables.

### 4.1 Tool table

| Tool | Language | Install | Handles well | Handles poorly | License |
|---|---|---|---|---|---|
| **PyMuPDF** (`fitz` / `pymupdf`) | Python (C extension) | `pip install PyMuPDF` | Fastest general text extraction; word coordinates; page rendering to image; table detection; built-in Tesseract OCR integration (`get_textpage_ocr`); PDF manipulation | AGPL licensing needs review for commercial deployment; table extraction is basic vs pdfplumber/Camelot | AGPL / commercial (Artifex) |
| **pdfplumber** | Python (pure, built on pdfminer.six) | `pip install pdfplumber` | Word/character coordinates, crop regions, tunable table extraction, visual debugging — the best tool for irregular layouts like tradeline blocks and payment grids | No OCR; slower than PyMuPDF on large batches; no PDF generation/modification | MIT |
| **pdfminer.six** | Python (pure) | `pip install pdfminer.six` | Low-level layout control (char positions, text boxes, LAParams); the engine underneath pdfplumber | Verbose, technical API; you write the row logic yourself | MIT |
| **pypdf** | Python (pure) | `pip install pypdf` | Lightweight text + metadata extraction, merge/split/rotate; zero compiled deps | No layout info, no OCR, no table reconstruction; headers/footers indistinguishable from body text | BSD |
| **Tabula** (`tabula-py`) | Python wrapper around tabula-java | `pip install tabula-py` — **requires Java 8+** on PATH | One-line PDF→DataFrame/CSV/JSON for clean ruled tables; batch mode | Java dependency; guesses headers/types (1 → 1.0, blanks → NaN); useless on borderless or scanned PDFs | MIT (tabula-py) |
| **Camelot** (`camelot-py`) | Python | `pip install camelot-py` (v2.0.0; `[cv]` extra pulls OpenCV/Ghostscript; `[ml,ocr]` extra pulls PyTorch for scanned tables) | Ruled tables (`lattice`) and borderless tables (`stream`, plus `network`/`hybrid` in 2.0); per-table accuracy report; DataFrame output | Needs tuning on unruled layouts; older versions needed Ghostscript; `ml` parser is heavy (PyTorch) | MIT |
| **Tesseract OCR** | C++ engine; Python via `pytesseract` wrapper or OCRmyPDF | System package: `apt install tesseract-ocr` / `brew install tesseract`; then `pip install pytesseract` (wrapper only — the binary must exist separately) | OCR of page images; the standard open-source engine; language packs (`eng` etc.) | Needs rasterized input (not PDF directly); accuracy drops on low-DPI scans, skewed pages, and small print — payment-grid digits are the highest-risk OCR target | Apache 2.0 |
| **OCRmyPDF** | Python (wraps Tesseract + Ghostscript/qpdf) | `apt install ocrmypdf` (Debian/Ubuntu) or `pip install ocrmypdf` + system Tesseract/Ghostscript; macOS `brew install ocrmypdf` | Whole-PDF OCR: adds an invisible searchable text layer, `--skip-text` for mixed docs, `--deskew`, PDF/A output, sidecar text file | Slower (per-page OCR); heavy system dependency chain; OCR errors propagate silently into the text layer unless validated | MPL-2.0 |
| **Docling** | Python | `pip install docling` | ML layout detection + table structure recovery (TableFormer); good fallback for scanned/complex layouts | Heavy model downloads; overkill for born-digital bureau PDFs; newer project, API still moving | MIT |

Sources: https://pypi.org/project/pdfplumber/0.11.1/ ; https://pypi.org/project/tabula-py/2.11.0/ ; https://howpremium.com/7-python-pdf-extractors-compared-which-one-should-you-use/ ; https://pdfmux.com/blog/extract-text-from-pdf-python/ ; https://freedom251.com/open-source-pdf-parsers-which-library-fits-your-documents/ ; https://todkett.com/guides/extract-tables-from-pdf-python/ ; https://www.azcunadynamics.com/blog/table-extraction-from-pdfs ; https://canner.ca/hosting/searchable-pdf-ocr ; https://www.bigiron.cc/guides/ocr-pipelines-from-scanner-to-searchable-pdf-with-ocrmypdf ; https://www.pdf4.dev/blog/how-to-ocr-a-pdf

### 4.2 Recommended ingestion pipeline (design, not a sourced fact)

1. **Detect text layer:** `page.get_text()` (PyMuPDF) — if a page yields < N characters, treat as scanned.
2. **Born-digital path:** PyMuPDF text + blocks → bureau detection (header string match: "Equifax" / "Experian" / "TransUnion" + report date) → section splitting on heading text → pdfplumber word-coordinate extraction for tradeline blocks and payment grids → regex field parsers per section → canonical item model.
3. **Scanned path:** OCRmyPDF `--skip-text --deskew` → re-run step 2, with a **low-confidence flag** on every OCR-derived field; payment-grid digits and dates from OCR must be human-confirmed in the UI before they drive a dispute.
4. **Validation pass:** cross-check extracted totals against the report's own summary block (account counts, total balances) where the bureau prints one; mismatch = parse failure, route to manual review.
5. **Never send the raw PDF to a third-party parsing API.** All parsing runs locally (see §6).

### 4.3 Credit-report-specific parsers / projects found

| Project | What it is | Verdict |
|---|---|---|
| `kiranbatchu/creditreport` | FastAPI app that **generates** synthetic multi-bureau credit reports (Equifax/Experian/TransUnion formats) for testing | Useful as a **test-data generator** for parser development; does not parse real reports. https://deepwiki.com/kiranbatchu/creditreport/2-api-reference |
| `ccparse` (PyPI) | Parses TD Business Visa credit-card **statements** (not credit reports) | Not applicable to bureau reports; useful only as a code pattern (pdfplumber + strategy pattern + balance validation). https://pypi.org/project/ccparse/ |
| CRS One (CRS Credit API) | Commercial tri-bureau API returning all three bureaus in one normalized schema (JSON/XML/PDF) | Paid, credentialed bureau access; not open source; cited as a schema reference only. https://crscreditapi.com/products/crsone |
| Grok Bot templates ("CreditGrok", "Clean Slate", "Credit file correction specialist") | Agent templates that pull ACR reports and draft disputes | Prompt/template-level tools, not parsers; no parsing code inspected. https://www.grokbottemplates.dev/templates?cadence=on-demand&connector=email&sort=checked&page=10 |

**Bottom line: no usable open-source US credit-report parser exists. Build is required.**

---

## 5. Mapping table — parsed item → claim(s)

Claims are the 8 ranked claims in the Firestore `claims` collection (`~/workspace/tools/consumer-law-api/data/seed-data.json`, read 2026-12-04). Statute citations below match the database's own `statute` fields, cross-checked against the FCRA text as cited in the sources.

| # | Parsed item (trigger condition) | Claim in our database | Statute |
|---|---|---|---|
| 1 | **Hard inquiry from an inquirer the user has no relationship with** (no application, no account, no pre-screen consent) — inquirer name + date are the exhibit | Unauthorized inquiry — no permissible purpose | FCRA § 1681b(a), (f); liability §§ 1681n / 1681o |
| 2 | **Hard inquiry by a debt collector / litigant for litigation purposes** (litigation is not a permissible purpose) | Unauthorized inquiry — no permissible purpose | FCRA § 1681b(a), (f); §§ 1681n / 1681o |
| 3 | **Account the user previously disputed is still reporting with no "disputed" / "in dispute" notation** (compare against the user's dispute log — ingestion must join parsed items to prior disputes) | Failure to mark account as disputed | FCRA §§ 1681s-2(a)(3) + (b)(1)(E) |
| 4 | **Bureau verified an item after dispute but the underlying data is unchanged and no real investigation is evidenced** (re-dispute outcome: "verified, no change" + furnisher data identical) — needs dispute-response ingestion, not just the report; the report supplies the before/after comparison | No reasonable investigation — e-OSCAR rubber-stamp (bureau) | FCRA § 1681i(a); §§ 1681n / 1681o |
| 5 | **Furnisher verified an item after dispute with no change to inaccurate data** (same before/after comparison, furnisher side) | No reasonable investigation — furnisher rubber-stamp | FCRA § 1681s-2(b)(1)(A)–(E) |
| 6 | **Collection account reporting while the user never received validation / the collector continued collection during the 30-day validation window** — report supplies the collection tradeline + date; validation facts come from the user's mail log / collector communications | Collecting without validation / no validation notice | FDCPA § 1692g(a)–(b); Reg. F 12 C.F.R. § 1006.34 |
| 7 | **Collection or charge-off whose DOFD is later than the true first delinquency** (cross-bureau DOFD mismatch, or DOFD inconsistent with the account's own payment history / user's records) | Re-aging a charge-off | FCRA §§ 1681c(a)(4), 1681c(c), 1681s-2(a)(5) + (b); § 1681i |
| 8 | **Collection or charge-off still reporting more than 7 years + 180 days after DOFD** (compute from extracted DOFD + report date) | Re-aging a charge-off (obsolete-information limb) — and, as a standalone theory, obsolete information under § 1681c | FCRA §§ 1681c(a)(4), 1681c(c); § 1681i |
| 9 | **Late-payment marks older than 7 years still reporting** (compute from the payment-history grid dates) | Obsolete information — maps to the re-aging claim family in the DB; if a standalone obsolete-information claim is added, cite § 1681c(a)(5) | FCRA § 1681c(a)(5); § 1681i |
| 10 | **Chapter 13 bankruptcy reporting more than 7 years after filing, or Chapter 7 more than 10 years after filing** | Obsolete information — same claim family as #8/#9 | FCRA § 1681c(a)(1) (10-year bankruptcy rule); § 1681i |
| 11 | **Collection account with no identifiable original creditor, no contract/assignment chain in the user's records, or a collector the user never heard from** — report supplies the tradeline; the *absence* of proof is established by the collector's failure to validate (pair with #6) | Collecting a debt with no contract / assignment proof (defence + counterclaim) | State contract law; FDCPA §§ 1692e(2)(A), 1692e(5), 1692e(10), 1692f(1) |
| 12 | **Same debt reported twice** (original creditor charge-off + collector tradeline for the same account, or two collectors reporting the same debt) | Inaccuracy — no standalone ranked claim in the DB; plead under the furnisher/bureau reasonable-investigation claims (#4/#5) and § 1681e(b) reasonable-procedures theory | FCRA § 1681i(a); § 1681s-2(b); § 1681e(b) (supporting) |
| 13 | **Account with a wrong balance, wrong credit limit, wrong status, or wrong payment-history marks** (cross-bureau mismatch, or mismatch vs the user's statements) | Inaccuracy — same pleading route as #12 | FCRA § 1681i(a); § 1681s-2(b); § 1681e(b) (supporting) |
| 14 | **Personal-information errors: a name the user never used, an address where they never lived, a wrong DOB, a wrong SSN last-4** | Mixed file / inaccuracy — pleading route as #12; a wrong SSN/DOB is the strongest mixed-file signal | FCRA § 1681i(a); § 1681e(b) (supporting) |
| 15 | **Account listed as "authorized user" that the user never agreed to, or an account that is not theirs at all** | Inaccuracy / mixed file — pleading route as #12 | FCRA § 1681i(a); § 1681s-2(b) |
| 16 | **Collection tradeline still reporting after the user sent a cease-communication letter and the collector kept reporting/collecting** — report supplies the tradeline + dates; the cease letter is in the user's correspondence log | Continued contact after cease-communication | FDCPA §§ 1692c(c), 1692e(11); Reg. F |

**Total mappings: 16** (covering all 8 ranked claims in the database; claims #4 and #5 need dispute-response data in addition to the report itself, and claims #6, #11, #16 need the user's correspondence/mail log joined to the parsed tradeline — the report alone never proves them).

**Statute sources for the mapping table:** the claims database itself (`data/seed-data.json`, `claims` collection) for claim names and citations; 15 U.S.C. § 1681c reporting periods and the 7-year + 180-day clock per https://thekimlawfirmllc.com/re-aged-debt-credit-report/ and https://thekimlawfirmllc.com/long-adverse-information-remain-credit-report/ ; bankruptcy retention periods per https://stg1.experian.com/blogs/ask-experian/what-to-look-for-when-you-review-your-credit-report/.

**Detection notes (design, not sourced facts):**
- Mapping #1 is the highest-value automated detection: it needs only the inquiry section + a user-confirmed list of their real applications/accounts. Everything else in the table needs either cross-bureau comparison, a dispute log, or a correspondence log.
- Mapping #8 is pure arithmetic (DOFD + 7y 180d < report date) and should be computed at ingestion time for every negative item — it is the cheapest claim in the system.
- Mappings #12–#15 are *inaccuracy* detections; the database has no standalone "inaccuracy" claim, so they route into the investigation claims. If the team adds a § 1681e(b) reasonable-procedures claim to the database, these four mappings attach to it directly.

---

## 6. Privacy — handling reports full of PII

A credit report is close to the most sensitive document a consumer owns: full legal name and aliases, current and former addresses, date of birth, partial SSN, phone numbers, employers, and masked account numbers for every credit account, plus the full financial history. The FTC's business guidance treats SSNs and financial account data as the information "thieves use most often to commit fraud or identity theft" and states that statutes including the FCRA and the Gramm-Leach-Bliley Act "may require you to provide reasonable security for sensitive information." Source: https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business

The FTC's five principles — **take stock, scale down, lock it, pitch it, plan ahead** — map directly onto this system (same source). Concrete rules:

### 6.1 What to store vs what to mask

| Data | Store | Rule |
|---|---|---|
| Full name | Yes, as printed | Needed to draft disputes and match accounts |
| Name variants | Yes | Needed for mixed-file detection |
| Addresses (current + prior) | Yes | Needed for disputes; prior addresses are also identity-verification material |
| Date of birth | Yes — **store as date, access-controlled** | Needed for disputes; do not display in full in logs or agent transcripts |
| SSN | **Last 4 digits only, always** | The report itself only shows the last 4. Never store, log, or transmit a full SSN. If OCR ever produces a 9-digit SSN-like string, redact at ingestion before persistence |
| Account numbers | **Masked as printed** (e.g. `****1234`) | Never store a full account number even if a non-ACR source provides one; the masked form is sufficient to key accounts and draft disputes (bureaus identify accounts by the masked number + creditor) |
| Balances, limits, dates, statuses, payment history | Yes | This is the working data of the system |
| Phone numbers, employers | Yes, access-controlled | Low dispute value; store only because the report contains them and the user may need them for identity verification |
| Raw uploaded PDF | **Yes, but encrypted at rest, single-purpose, and deletable** (see 6.3) | Needed for re-parsing and as evidence; never the default thing agents read — agents read the structured extraction |

### 6.2 Never log

- Full SSN or full account numbers — in application logs, agent transcripts, error messages, crash reports, or analytics events. Scrub with a regex redaction pass on every log line before it is written (SSN pattern `\d{3}-\d{2}-\d{4}` and 9 consecutive digits in a PII context; account-number patterns are bureau-specific and must be handled by masking at the extraction layer, not by log scrubbing alone).
- Raw PDF bytes or base64 in logs, tickets, or chat transcripts.
- The user's full DOB in logs or notifications.
- **Design rule:** any field marked `sensitive` in the data model is excluded from structured logging by default; an agent that needs it must fetch it through an explicit, audited read. (Design rule, not a sourced fact.)

### 6.3 Local-only processing (recommendation)

- **Parse on the user's own machine / the system's own server, never via a third-party document-parsing API.** Every tool in §4 runs locally (pdfplumber, PyMuPDF, Tesseract, OCRmyPDF are all local). Sending a credit report to a cloud OCR/extraction vendor would disclose the user's full file to a fourth party with no FCRA relationship to the consumer. (Recommendation grounded in the FTC "scale down / lock it" principles above; the "never use a third-party parsing API" rule is our design decision.)
- If a hosted deployment is ever used, the upload must travel over TLS, the PDF must be stored encrypted at rest (AES-256 or platform equivalent), and the decryption key must not live next to the data. Encryption-at-rest is a standard control; no specific statute was found in this research that mandates a particular cipher for this system — **that is a gap, not a verified requirement** (see §7).
- **Retention:** keep the raw PDF only as long as needed for parsing, dispute drafting, and evidence (the dispute cycle is ~30–45 days per round under § 1681i(a)(1), plus follow-up rounds). After the user's disputes for that pull are resolved, offer deletion of the raw PDF while keeping the structured extraction. The FTC's "pitch it — properly dispose of what you no longer need" principle supports a defined retention + secure-deletion policy. Source: https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business
- **Access:** per-user isolation — a user (and their agent team) sees only their own reports. No cross-user search, no shared training data, no use of report contents for model training.
- **Consent & purpose limitation:** the upload screen must state, in plain language, what will be extracted, what will be stored, and that the data is used only to find claims and draft disputes. Do not repurpose report data for marketing, lead scoring, or any other product.

### 6.4 What this research did NOT establish (privacy)

- Whether any specific state privacy law (e.g. CCPA/CPRA, New York SHIELD Act) imposes additional duties on this system — **unverified; needs a legal review before launch.**
- Whether storing credit reports in Firestore (the current `consumer-law-db` project) meets any applicable security standard — **unverified; Firestore's default encryption and access controls were not evaluated in this lane.**

---

## 7. What could NOT be verified

1. **Exact ACR print-to-PDF layout per bureau.** No public page shows a current, full sample of the Equifax, Experian, or TransUnion *AnnualCreditReport.com* printout (as opposed to each bureau's own product sample or the older print-image formats). The Equifax "Print Credit Report" button and 70+ page length are documented for Equifax; the equivalent Experian/TransUnion save controls are **unverified**. **Fix:** capture real (redacted) ACR PDFs from all three bureaus and build the section detectors against them.
2. **Whether DOFD is explicitly labelled on all three ACR printouts.** Confirmed for Experian's sample report; **unverified** for Equifax and TransUnion ACR printouts. If a bureau omits DOFD, it must be inferred from the payment history — a materially weaker extraction.
3. **The $16.00 (2026) maximum charge for an additional report.** Cited only via a secondary source; not verified against the Federal Register / Regulation V Appendix O directly.
4. **Any open-source US credit-report parser.** None found after targeted searching; the negative finding is reported, but absence of evidence is not proof — a parser could exist under a name this search did not hit. **Fix:** one more pass over GitHub code search for "credit report" + bureau names before parser build starts.
5. **Privacy-law overlay.** No specific state-law or Firestore-security evaluation was done in this lane (see §6.4).
6. **Equifax's "six additional free reports through Dec 31, 2026" offer.** Documented on a CFPB page, but it expires 2026-12-31 — four weeks from this writing — so it is noted for completeness and should not be built into the product.

---

## Sources

- FTC, "Free Credit Reports" — https://consumer.ftc.gov/articles/free-credit-reports
- FTC, "You now have permanent access to free weekly credit reports" (Oct 2023) — https://consumer.ftc.gov/consumer-alerts/2023/10/you-now-have-permanent-access-free-weekly-credit-reports
- CFPB, credit-report answers hub — https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/answers/key-terms/
- CFPB, "How to rebuild your credit" — https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/how-to-rebuild-your-credit/
- CFPB, "Understand your credit report" (handout, PDF) — https://files.consumerfinance.gov/f/documents/cfpb_understand_your_credit_report_handout.pdf
- AnnualCreditReport.com — https://www.annualcreditreport.com
- Experian, "What to Look for When You Review Your Credit Report" — https://stg1.experian.com/blogs/ask-experian/what-to-look-for-when-you-review-your-credit-report/
- Experian, "Is My Rental History on My Credit Report?" (four-section taxonomy) — https://www.experian.com/blogs/ask-experian/is-my-rental-history-on-my-credit-report/
- Capital One, "What Is an Experian Credit Report?" — https://www.capitalone.com/learn-grow/money-management/experian-credit-report/
- TransUnion, "TransUnion Credit Report User Guide" (PDF) — https://www.transunion.com/docs/rev/business/clientResources/HowToReadCreditReport.pdf
- Solid Credit, "How to Get a Free Credit Report From All 3 Bureaus" (ACR save-as-PDF walkthrough) — https://www.solidcredit.com/download-credit-reports-guide
- MoneyFit, "How to Get Your Free Credit Report" — https://www.moneyfit.org/how-to-guides/credit-reports/how-to-get-your-free-credit-report/
- USSFCU, "How to Get Your Free Credit Reports from the Major Credit Bureaus" — https://www.ussfcu.org/media-center/senate-cents-a-financial-wellness-blog/blog-detail.html?cId=82784&title=how-to-get-your-free-credit-reports-from-the-major-credit-bureaus
- Credit Karma, "How Do I Get a Copy of My Credit Report?" — https://www.creditkarma.com/credit/i/get-copy-credit-report
- LegalClarity, "How to Read an Experian Credit Report and Spot Errors" — https://legalclarity.org/how-to-read-an-experian-credit-report-and-spot-errors/
- My Consumer Finance, "How to Read a Credit Report Section by Section" — https://myconsumerfinance.com/guides/how-to-read-a-credit-report-section-by-section/
- Kim Law Firm, "Re-Aged Debt on Your Credit Report" (§ 1681c / § 1681s-2(a)(5)) — https://thekimlawfirmllc.com/re-aged-debt-credit-report/
- Kim Law Firm, "How Long Adverse Information Stays on a Credit Report" — https://thekimlawfirmllc.com/long-adverse-information-remain-credit-report/
- FTC, "Protecting Personal Information: A Guide for Business" — https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business
- pdfplumber (PyPI) — https://pypi.org/project/pdfplumber/0.11.1/
- tabula-py (PyPI) — https://pypi.org/project/tabula-py/2.11.0/
- ccparse (PyPI, statement parser — not a credit-report parser) — https://pypi.org/project/ccparse/
- kiranbatchu/creditreport (synthetic report generator) — https://deepwiki.com/kiranbatchu/creditreport/2-api-reference
- CRS One tri-bureau API (schema reference) — https://crscreditapi.com/products/crsone
- "7 Python PDF Extractors Compared" — https://howpremium.com/7-python-pdf-extractors-compared-which-one-should-you-use/
- "Extract text from a PDF in Python" — https://pdfmux.com/blog/extract-text-from-pdf-python/
- "Best Open-Source PDF Parsers" — https://freedom251.com/open-source-pdf-parsers-which-library-fits-your-documents/
- "Extract tables from PDF in Python, 3 libraries" — https://todkett.com/guides/extract-tables-from-pdf-python/
- "Table extraction from PDFs: pdfplumber, Camelot, Tabula, and scans" — https://www.azcunadynamics.com/blog/table-extraction-from-pdfs
- "Make a scanned PDF searchable with OCR" — https://canner.ca/hosting/searchable-pdf-ocr
- "OCR pipelines: from scanner to searchable PDF with OCRmyPDF" — https://www.bigiron.cc/guides/ocr-pipelines-from-scanner-to-searchable-pdf-with-ocrmypdf
- "How to OCR a PDF and make scanned pages searchable (2026 guide)" — https://www.pdf4.dev/blog/how-to-ocr-a-pdf
- Claims database (local, read 2026-12-04) — `~/workspace/tools/consumer-law-api/data/seed-data.json`, `claims` collection (8 ranked claims)
