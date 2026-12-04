# CFPB / FTC Banned Debt Collectors

**Lane 2 research — Consumer Law Dispute OS**
**Date checked: Friday, December 4, 2026**
**Status: research only. No collector below was contacted, and nothing here is legal advice.**

## TL;DR — the headline answer

- **The CFPB does NOT publish a single consolidated "banned debt collectors" list.** Bans exist only as individual enforcement orders / stipulated judgments, scattered across the CFPB's enforcement-actions database. There is no CFPB "banned" search filter, no downloadable banned-list CSV, and no CFPB page that aggregates bans.
- **The FTC DOES publish a single consolidated list** — the "Banned Debt Collectors" page in its Legal Library — but it is a list of *cases*, not a clean list of *names*, and it lags: as fetched on Dec 4, 2026 it shows **14 case entries**, newest entry last updated Dec 10, 2024, and it does **not** include the FTC's newest ban (Global Circulation, final order May 9, 2025).
- **Counts conflict across sources, and all three numbers below are real but count different things:**
  - 14 — case entries on the FTC's official Banned Debt Collectors page as fetched Dec 4, 2026.
  - 37 — "entries" claimed by a third-party tracker (Masters Credit, last checked Nov 24, 2026), apparently counting individual defendants/cases on the FTC page at an earlier crawl. **Not independently verified.**
  - 207 — individual companies/people in a 2021 third-party compilation (CollectionAdvisor, Aug 8, 2021), each row linked to an FTC case/order. My count of the rows in the file's Appendix table is 208 (verified by line count) — the publisher's title says 207.
- **Verified in this pass (primary sources — FTC/CFPB case pages, court orders, agency press releases):**
  - **FTC: 104 named defendants permanently banned from debt collection, across 18 cases** (case-level verification from FTC case pages and linked orders), plus 2 more banned from the *merchant cash advance* industry only (not debt collection).
  - **CFPB: 32 named defendants permanently banned from debt collection, across 7 matters**, plus 1 partial ban (Performant Recovery — student-loan collection only).
  - **Grand total verified: 136 named defendants with full permanent debt-collection bans + 1 partial ban.**
- The Appendix reproduces the full 2021 third-party compilation (~207 names) for coverage, clearly marked as **not individually re-verified** in this pass.

---

## 1. Where the authoritative lists live

### FTC — one consolidated page (exists, but lags)

- **URL:** https://www.ftc.gov/legal-library/browse/cases-proceedings/banned-debt-collectors
- **What it is:** a filtered view of the FTC Legal Library ("Cases and Proceedings") showing only cases tagged as banned-debt-collector matters. Each entry is a *case*, and the case page names the banned defendants and links the stipulated order / permanent injunction.
- **Update cadence:** no published schedule. Entries appear to be added when a case resolves and the Legal Library record is updated; the "Last Updated" date on each entry is the date that case's page was last touched. As fetched Dec 4, 2026, the newest entry is National Landmark Logistics (last updated Dec 10, 2024). The May 9, 2025 Global Circulation final ban is **not** on the page — evidence the page lags by 7+ months.
- **No downloadable CSV** was found on the FTC page. There is no "download this list" link; the page is HTML only.
- **Source:** https://www.ftc.gov/legal-library/browse/cases-proceedings/banned-debt-collectors (fetched Dec 4, 2026)

### CFPB — no consolidated list (bans only exist as individual orders)

- **Enforcement database URL:** https://www.consumerfinance.gov/enforcement/actions/
- **What it is:** a searchable/paginated listing of all CFPB enforcement actions (361 filtered results shown on the unfiltered listing as fetched). Filters exist for keyword, category, status, and product — **there is no "banned" filter and no ban flag on any entry**. To find bans you must open each debt-collection action and read the order summary.
- **No downloadable CSV** of enforcement actions was found on consumerfinance.gov. A third-party mirror exists (Hugging Face dataset "cfpb-enforcement-actions", 386 formal orders, sourced from the same listing — https://huggingface.co/datasets/emperor-mew/cfpb-enforcement-actions), but it is **not authoritative** and was not used as a source for any ban below.
- **Newsroom:** CFPB enforcement press releases live under https://www.consumerfinance.gov/archive/newsroom/ (older releases) and the current newsroom; each release links the order. Press releases announce bans, but the order itself is the authority.
- **Source:** https://www.consumerfinance.gov/enforcement/actions/ (fetched Dec 4, 2026)

### How an agent should check whether a collector is banned

1. **FTC first:** search the FTC Banned Debt Collectors page (URL above) by company/person name. If found, open the linked case page and confirm the ban language in the case summary and the linked stipulated order. **Then also check the FTC Legal Library more broadly** (https://www.ftc.gov/legal-library/browse/cases-proceedings) and FTC press releases, because the banned page lags (Global Circulation, May 2025, is missing from it).
2. **CFPB second:** search the CFPB enforcement database (https://www.consumerfinance.gov/enforcement/actions/) by company/person name and open the action page; read whether the order "permanently bans" the defendant from debt collection. There is no shortcut — each action must be read.
3. **Confirm the instrument:** a ban counts only when a **court-entered stipulated final order / permanent injunction** or a **CFPB consent order** says so. A complaint, a temporary restraining order, a proposed settlement, or a press release headline alone does **not** establish a ban (see Section 4 flags).
4. **Check state AG actions too:** several bans below are joint FTC/CFPB + NY/IL Attorney General cases; the state AG press release sometimes states the ban more plainly than the federal page.
5. **Watch for successor names:** banned operators reappear under new company names (the FTC page itself warns of this). A name absent from every list is **not** proof of legitimacy.

---

## 2. FTC — verified permanent bans (104 defendants, 18 cases)

Every row below was verified against the FTC case page for that matter (case summary and/or linked order). "Scope" states what the order actually bans; read it — several bans also cover debt buying/selling and misrepresentations.

| # | Banned defendants | Case / order | Order date | Scope of ban | Source |
|---|---|---|---|---|---|
| 1 | National Landmark Logistics, LLC; National Landmark Service of United Recovery, LLC; Silverlake Landmark Recovery Group, LLC; Jean Cellent | FTC v. National Landmark Logistics, LLC, Matter 202 3071 (D.S.C.) | Dec 2021 (stipulated final order; related defendants settled Mar 15, 2021) | Permanently banned from debt collection of any kind; also banned from buying/selling debt and from misrepresentations (incl. claiming to be lawyers) | https://www.ftc.gov/legal-library/browse/cases-proceedings/202-3071-national-landmark-logistics-llc |
| 2 | Liberty Solutions & Associates, LLC; LSA Processing Systems, LLC; James Dennison; Eric Dennison (same National Landmark case, separate settlements) | Same case, Matter 202 3071 | Mar 15, 2021 | Permanently banned from playing any role in debt collection; barred from misrepresentations (incl. attorney/law-firm claims) | https://www.ftc.gov/news-events/news/press-releases/2021/03/defendants-two-phantom-debt-cases-will-be-banned-debt-collection-industry-ftc-settlement |
| 3 | International Credit Recovery, Inc. (d/b/a ICR); Richard Diorio, Jr.; Cynthia Powell | FTC v. American Future Systems, Inc., Matter 172 3085 (E.D. Pa.) | Apr 26–27, 2023 (stipulated order) | Permanent ban from the debt collection industry | https://www.ftc.gov/legal-library/browse/cases-proceedings/172-3085-american-future-systems-inc |
| 4 | Jonathan Braun (controller of RCG Advances) | FTC v. RCG Advances, LLC, Matter 192 3252 (S.D.N.Y.) | Judgment reported Feb 2024 (case page last updated Feb 14, 2024; exact order date not verified in this pass) | Permanent ban from the merchant cash advance **and debt collection** industries; $20.3M judgment | https://www.ftc.gov/legal-library/browse/cases-proceedings/192-3252-rcg-advances-llc |
| 5 | Global Asset Financial Services Group, LLC (a/k/a GAFS Group; also used "Global Mediation Group" and "Mediation Services"); Ankh Ali; Aziza Alo; Kenneth Moody; David Carr; 10D Holdings, Inc.; Trans America Consumer Solutions, LLC; Midwestern Alliance, LLC; TACS I, LLC; TACS II, LLC; TACS III, LLC; Jeremy Scinta; LLI Business Innovations, LLC; Regional Asset Maintenance, LLC; Omar Hussain; Cedar Rose Holdings and Development, Inc. | FTC v. GAFS Group, LLC, et al., Matter X190013, No. 3:19-CV-00055-GCM | Jun 12, 2019 (first 4 defendants) and Dec 11, 2019 (remaining defendants) | Permanently banned from the debt collection business and from misleading consumers about debt | https://www.ftc.gov/legal-library/browse/cases-proceedings/x190013-gafs-group-llc-et-al |
| 6 | Hylan Asset Management, LLC; Worldwide Processing Group, LLC (d/b/a Worldwide Processing, Forward Movement Recovery, FMR); Frank A. Ungaro, Jr.; Andrew Shaevel; Jon E. Purizhansky; Bobalew, LLC; Bobalew Management Corporation; 6P, LLC; 6P Management Corporation | FTC v. Hylan Asset Management, LLC, Matter 162 3188 / X180037, No. 1:18-cv-00710-LJV (W.D.N.Y.) | Jul 1, 2019 (stipulated orders) | Permanently banned from the debt collection industry (phantom-debt brokering and collecting) | https://www.ftc.gov/legal-library/browse/cases-proceedings/162-3188-x180037-hylan-asset-management-llc |
| 7 | Critical Resolution Mediation LLC; Parliament Services LLC; Brian Charles McKenzie; Tracy Dottrice Warren | FTC v. Critical Resolution Mediation LLC, Matter 192 3192 (N.D. Ga.) | Sep 27, 2021 (stipulated permanent injunction, entered by the court) | Permanently banned from the debt collection industry | https://www.ftc.gov/legal-library/browse/cases-proceedings/192-3192-critical-resolution-mediation-llc |
| 8 | Campbell Capital LLC; Robert Heidenreich (owner) | FTC v. Campbell Capital LLC, Matter 172 3057, No. 1:18-cv-01163 (W.D.N.Y.) | Feb 7, 2020 (Heidenreich stipulated order) | Heidenreich permanently banned from the debt collection industry | https://www.ftc.gov/legal-library/browse/cases-proceedings/172-3057-campbell-capital-llc |
| 9 | Stark Law, LLC (d/b/a Stark Recovery); Stark Legal, LLC; Ashton Asset Management, Inc.; CHM Capital Group, LLC (d/b/a Capital Harris Miller & Associates); HKM Funding, Ltd. (as manager of CHM); Pacific Capital Holdings, Inc. (f/k/a Charles Hunter Miller & Associates, Inc., d/b/a Pacific Capital); Hirsh Mohindra; Gaurav Mohindra; Preetesh Patel | FTC v. Stark Law, LLC, Matter 152 3243, No. 1:16-cv-3463 (N.D. Ill.) | Nov 1, 2017 (stipulated final judgments) | Banned from the debt collection business and from selling debt portfolios (phantom payday-loan debts) | https://www.ftc.gov/legal-library/browse/cases-proceedings/152-3243-stark-law-llc-dba-stark-recovery |
| 10 | Absolute Financial Services, LLC; Absolute Financial Services Recovery, LLC; AFSR Global Logistics, LLC; Lashone Elam (a/k/a Lashone Caldwell); Talesia Neely | FTC v. Absolute Financial Services, LLC, Matter 202 3072, No. 0:20-cv-02596-JMC (D.S.C.) | Mar 15–17, 2021 (stipulated final orders) | Permanently banned from playing any role in debt collection; barred from misrepresentations (incl. attorney/law-firm claims) | https://www.ftc.gov/legal-library/browse/cases-proceedings/202-3072-absolute-financial-services-llc |
| 11 | Global Processing Solutions, LLC; Intrinsic Solutions, LLC; North Center Collections, Inc.; Diverse Financial Enterprises, Inc.; Capital Security Investments, LLC; American Credit Adjusters, LLC; Advanced Mediation Group, LLC; Apex National Services, LLC; Mitchell & Maxwell, LLC; Mirage Distribution, LLC; Lamar Snow; Jahaan McDuffie; Glentis Wallace (a/k/a Glen Wallace) | FTC v. Global Processing Solutions, Matter 172 3160 / X180006 | Sep 7, 2018 (stipulated orders; default judgment for Advanced Mediation Group et al.) | Banned from the debt collection business and from buying or selling debt | https://www.ftc.gov/legal-library/browse/cases-proceedings/172-3160-x180006-global-processing-solutions-advanced-mediation-group-lamar-snow-jahaan-mcduffie-glentis-wallace |
| 12 | Kelly S. Brace; Braclaire Management, LLC (d/b/a Clear Credit Services, Clear Credit Solutions, Delaware Solutions); Credit Clear Solutions, LLC; Solidus Group, LLC; Solidus Solutions, LLC | FTC v. Delaware Solutions, Matter 152 3136 / X160009, No. 1:15-cv-00875-RJA (W.D.N.Y.) | Jul 13, 2016 and Aug 24, 2016 (stipulated orders for permanent injunction) | Banned from the debt collection business (phony-debt scheme) | https://www.ftc.gov/legal-library/browse/cases-proceedings/152-3136-x160009-delaware-solutions |
| 13 | Unified Global Group, LLC; ARM WNY, LLC (d/b/a Accredited Receivables Management); Audubon Financial Bureau LLC (d/b/a AFB); Domenico D'Angelo (a/k/a Dominick D'Angelo); Anthony Coppola | FTC v. Unified Global Group, Matter 1423140, No. 1:15-cv-00422-EAW (W.D.N.Y.) | Sep 7, 2016 (companies + D'Angelo); Aug 30, 2017 (Coppola) | Banned from the debt collection business (stipulated orders for permanent injunction) | https://www.ftc.gov/legal-library/browse/cases-proceedings/1423140-unified-global-group |
| 14 | Goldman Schwartz Inc. (d/b/a Goldman, Schwartz, Lieberman & Stein); Debtcom, Inc. (d/b/a Cole, Tanner, & Wright); Harris County Check Recovery Inc.; The G. Wright Group, Inc. (d/b/a The Wright Group); Gerald Wright (a/k/a Barry Schwartz); Starlette Foster (a/k/a Star Foster); Jennifer Zamora | FTC v. Goldman Schwartz Inc., Matter 122 3096 / X130029, No. 4:13-cv-00106 (S.D. Tex.) | May 19–28, 2014 (stipulated order / order for permanent injunction) | Permanently out of the debt collection business (deception, insults, false threats) | https://www.ftc.gov/legal-library/browse/cases-proceedings/122-3096-x130029-goldman-schwartz-inc |
| 15 | The Primary Group Inc. (f/k/a A Primary Systems Group Inc., d/b/a Primary Solutions, PSA Investigations); Gail Daniels | FTC v. The Primary Group, Matter 1423158, No. 1:15-CV-1645 (N.D. Ga.) | Jun 16, 2016 (district court order granting summary judgment; prohibiting debt collection activities) | Prohibited from debt collection activities and misrepresentations | https://www.ftc.gov/legal-library/browse/cases-proceedings/1423158-primary-group |
| 16 | Global Circulation, Inc.; Kenneth Redon III (owner) | FTC v. Global Circulation, Inc., No. 1:24-cv-04927-TRJ (N.D. Ga.) | **May 9, 2025** (stipulated Permanent Injunction and Monetary Judgment, Doc. 35) | Permanently banned from debt collection **and debt brokering**; barred from misrepresentations and Impersonation Rule / GLB Act violations; $9,684,338 judgment (suspended on asset turnover) | https://www.ftc.gov/system/files/ftc_gov/pdf/DE%2035%20-%20Stipulated%20Final%20Order%20for%20Permanent%20Injunction%20and%20Monetary%20Judgment%20with%20attachments.pdf |
| 17 | 4 Star Resolution LLC (d/b/a Consumer Recovery Group, Four Star Capital Services, Four Star Resolution Services, FS Mediation Group); Profile Management, Inc.; International Recovery Service LLC (d/b/a Financial Mediation Group); Travell Thomas; Charles P. Blakely, III; Merchant Recovery Service, Inc.; Maurice Sessum | FTC v. 4 Star Resolution, LLC, Matter 122 3202, No. 1:15-cv-0112-WMS (W.D.N.Y.) | Mar 22, 2018 (stipulated orders for permanent injunction) | Banned from the debt collection business and from buying or selling debt | https://www.ftc.gov/legal-library/browse/cases-proceedings/122-3202-4-star-resolution-llc |
| 18 | Hardco Holding Group LLC; S&H Financial Group Inc.; Daryl M. Hall (all d/b/a Alliance Law Group) | FTC v. Hardco Holding Group LLC (Alliance Law Group), U.S. District Court for the Middle District of Florida, Orlando Division | Dec 5, 2017 (stipulated order entered by the court) | Banned from participating in debt collection activities, buying or selling consumer or commercial debt, and trading in consumer information related to a debt; $702,059 judgment (partially suspended) | https://www.insidearm.com/news/00043533-ftc-bans-three-scammers-posing-debt-colle/ |
| 19 | American Credit Crunchers, LLC; Ebeeze, LLC; Varang K. Thaker (also d/b/a American Credit Crunchers) | FTC v. American Credit Crunchers, LLC, No. 12-cv-1028 (N.D. Ill.) | Oct 10, 2012 (Stipulated Final Judgment and Order for Permanent Injunction, Doc. 49) | Permanent injunction incl. ban on performing debt collection or debt collection marketing services of any kind | https://www.ftc.gov/sites/default/files/documents/cases/2012/10/121023acstip.pdf |

**Count check (FTC):** rows 1–2 = 8; row 3 = 3 (11); row 4 = 1 (12); row 5 = 16 (28); row 6 = 9 (37); row 7 = 4 (41); row 8 = 2 (43); row 9 = 9 (52); row 10 = 5 (57); row 11 = 13 (70); row 12 = 5 (75); row 13 = 5 (80); row 14 = 7 (87); row 15 = 2 (89); row 16 = 2 (91); row 17 = 7 (98); row 18 = 3 (101); row 19 = 3 (**104**).

**Additional FTC context (verified):**
- The FTC's 2019 FDCPA annual report states the FTC "secured permanent bans against 32 companies and individuals" in 2018 alone — consistent with bans being routine FTC relief, not a one-off list. Source: https://s3.us-east-1.amazonaws.com/files.consumerfinance.gov-mirror/f/documents/cfpb_fdcpa_annual-report-congress_03-2019.pdf
- The FTC's "Operation Corrupt Collector" (2020) report catalogues the federal/state phantom-debt crackdown, including the GAFS, Hylan, Campbell Capital, National Landmark and Absolute Financial cases above. Source: https://www.ftc.gov/system/files/documents/reports/operation-corrupt-collector-federal-state-actions-2020/oppcorruptcollectorreport2020.pdf
- The FTC's banned-list page itself notes stipulated final orders "have the force of law when approved and signed by the District Court judge." Source: https://www.ftc.gov/news-events/news/press-releases/2021/12/phantom-debt-collectors-permanently-banned-industry-ftc-settlement

---

## 3. CFPB — verified permanent bans (32 defendants, 7 matters + 1 partial ban)

The CFPB publishes **no consolidated banned list**, so this table was assembled by reading individual enforcement-action pages and orders. It is a verified lower bound, not a certified-complete census (see Section 6 gaps).

| # | Banned defendants | Case / order | Order date | Scope of ban | Source |
|---|---|---|---|---|---|
| 1 | Commonwealth Financial Systems, Inc. | CFPB administrative order (Dec 15, 2023) | Dec 15, 2023 | Permanently banned from participating in or assisting others in any debt collection activities, debt buying, debt selling, and consumer reporting activities; must ask all CRAs to delete all collection accounts it furnished; $95,000 civil money penalty | https://www.consumerfinance.gov/enforcement/actions/commonwealth-financial-systems-inc/ |
| 2 | Yorba Capital Management, LLC; Daniel Portilla, Jr. (former sole owner/managing member) | In the matter of Yorba Capital Management, LLC and Daniel Portilla, Jr., File No. 2021-CFPB-0001 (consent order) | Apr 6, 2021 | Consent order permanently bans both Yorba and Portilla from the debt collection business (and from participating in / assisting others in collecting consumer debt); $860,000 redress (suspended) + $2,200 civil money penalty | https://www.consumerfinance.gov/enforcement/actions/yorba-capital-management-llc-and-daniel-portilla-jr |
| 3 | Bradley Hochstein (former CEO/part-owner, National Credit Adjusters, LLC) — **individual only; see flag in Section 4 for the company** | In the matter of National Credit Adjusters, LLC and Bradley Hochstein, File No. 2018-BCFP-0004 (consent order) | Jul 13, 2018 | Hochstein permanently barred from working in any business that collects, buys, or sells consumer debt; permanently restrained from acting as officer, director, employee, agent or advisor to any such business | https://www.consumerfinance.gov/archive/newsroom/bureau-settles-national-credit-adjusters-llc-and-bradley-hochstein/ |
| 4 | Northern Resolution Group, LLC; Enhanced Acquisitions, LLC; Douglas MacKinnon; Delray Capital, LLC; Mark Gray | CFPB + NY Attorney General, stipulated final judgments (W.D.N.Y.) | Jul 25, 2019 (proposed settlements filed/announced; judgments entered thereafter — exact entry date not verified in this pass) | Permanent industry ban on all defendants (permanently barred from acting as debt collectors); $60M judgment vs. MacKinnon et al.; $6M judgment vs. Gray/Delray Capital | https://ag.ny.gov/press-release/2019/attorney-general-james-announces-66-million-settlement-shutting-down-illegal-debt |
| 5 | Sumant Khan; S Payment Processing Solutions, LLC; Mohan Bagga; Tasha Pratcher; Marcus Brown; Sarita Brown; WNY Account Solutions, LLC; Check & Credit Recovery, LLC; Credit Power, LLC; Universal Debt & Payment Solutions, LLC; Universal Debt Solutions, LLC; WNY Solutions Group, LLC | CFPB v. Universal Debt & Payment Solutions, LLC, et al. (phantom-debt operation; W.D.N.Y./M.D. Fla. litigation) | Aug 21, 2019 (Khan + S Payment Processing); Nov 15, 2019 (Bagga); Dec 15, 2020 (Pratcher); Oct 20, 2021 (Browns, WNY Account Solutions + 5 defaulted corporate collectors) | Each judgment/order permanently bans the named defendants from engaging in debt collection activities (and from misrepresentations / misuse of consumer information) | https://www.consumerfinance.gov/enforcement/actions/universal-debt-payment-solutions-llc-et-al/ |
| 6 | JPL Recovery Solutions, LLC; Regency One Capital LLC; ROC Asset Solutions LLC (d/b/a API Recovery Solutions and Northern Information Services); Check Security Associates LLC (d/b/a Warner Location Services, Pinnacle Location Services, and Orchard Payment Processing Systems); Keystone Recovery Group, LLC; Blue Street Asset Partners, Inc.; Christopher L. Di Re; Scott A. Croce; Brian J. Koziel; Marc D. Gracie; Susan A. Croce | CFPB + NY Attorney General v. JPL Recovery Solutions, LLC, et al., stipulated judgment (W.D.N.Y.) | May 25, 2022 | Judgment "permanently bans them from being debt collectors"; $4M civil money penalties ($2M CFPB + $2M NY, rising to $5M if late) | https://www.consumerfinance.gov/enforcement/actions/jpl-recovery-solutions-llc-et-al/ |
| 7 | **PARTIAL BAN — Performant Recovery, Inc.** | In the matter of Performant Recovery, Inc., File No. 2024-CFPB-0016 (consent order) | Dec 9, 2024 | **Banned from servicing or collecting any student loan debt** (not a whole-industry ban — Performant's other lines were not covered by this order); $700,000 civil money penalty | https://www.consumerfinance.gov/enforcement/actions/performant-recovery-inc/ |

**Count check (CFPB):** row 1 = 1; row 2 = 2 (3); row 3 = 1 (4); row 4 = 5 (9); row 5 = 12 (21); row 6 = 11 (**32**); row 7 = 1 partial ban. **Total: 32 full permanent debt-collection bans + 1 partial (product-line) ban.**

---

## 4. FLAGS — press-release claims and names that are NOT bans

Do not present any of the following as a banned collector. Each is included because a headline, article, or database entry could mislead an agent.

| Name | What the record actually shows | Source |
|---|---|---|
| **Portfolio Recovery Associates, LLC (PRA)** | The largest debt buyer in the US has **two CFPB orders and no ban**. 2015 consent order (File No. 2015-CFPB-0023): $19M+ redress, $8M penalty, conduct restrictions. 2023 stipulated final judgment (E.D. Va. No. 2:23-cv-00110, entered Apr 13, 2023): $12.18M+ redress, $12M penalty, 7-year conduct restrictions (incl. documentation requirements before legal collections). PRA still operates and files collection suits. | https://www.consumerfinance.gov/enforcement/actions/ (PRA entries); https://texasdebtlaw.com/being-sued-by-portfolio-recovery-associates-in-texas/ |
| **Phoenix Financial Services, LLC** | CFPB consent order Jun 8, 2023 (File No. 2023-CFPB-0004): $1.675M penalty + redress for collecting unsubstantiated medical debts. **Conduct requirements only — no industry ban.** The company later closed its Fishers, Indiana office (business decision, layoffs reported by IBJ) — a closure is not a ban. | https://www.consumerfinance.gov/archive/newsroom/cfpb-takes-action-against-phoenix-financial-services-for-illegal-medical-debt-collection-and-credit-reporting-practices/ |
| **McDonnell & Associates LLC (d/b/a First Capital Group, Maxwell & Bryant Group, Lewis, McDonnell & Associate LLC); Oscar Gerardo Gonzalez Martin; Oscar Ruiz Canela** | **NOT banned — case pending.** FTC complaint filed Nov 2, 2026; ex parte temporary restraining order issued Nov 5, 2026 (C.D. Cal. No. 8:26-cv-03224-MRA-KES) freezing assets and appointing a receiver. A TRO is emergency interim relief, not a finding of liability and not a ban. | https://www.ftc.gov/news-events/news/press-releases/2026/11/ftc-action-results-court-issuing-temporary-restraining-order-halting-phantom-debt-collection ; https://www.ftc.gov/legal-library/browse/cases-proceedings/2523146-first-capital-group |
| **National Credit Adjusters, LLC (the company)** | Only its former CEO Bradley Hochstein was permanently barred (Jul 13, 2018). The company itself was barred from *certain collection practices* and paid penalties — it was **not** shut down and still operates as a debt buyer/collector. Do not list "NCA" as a banned company. | https://www.consumerfinance.gov/archive/newsroom/bureau-settles-national-credit-adjusters-llc-and-bradley-hochstein/ |
| **Rome Finance / Colfax Capital Corporation / Culver Capital, LLC** | Permanently banned from **consumer lending** (CFPB + 13 state AGs, ~$92M debt relief, ~17,000 servicemembers/consumers) — not from debt collection as such. Adjacent, not a debt-collection ban. | https://www.consumerfinance.gov/archive/newsroom/cfpb-and-13-state-attorneys-general-obtain-about-92-million-in-debt-relief-for-servicemembers-harmed-by-predatory-lending-scheme/ |
| **RCG Advances, LLC; Robert Giardina** | Permanently banned from the **merchant cash advance** industry only. Only Jonathan Braun (same case) was also banned from **debt collection**. Do not list the company as debt-collection-banned. | https://www.ftc.gov/legal-library/browse/cases-proceedings/192-3252-rcg-advances-llc |
| **Universal Debt payment processors** (Frontline Processing Corp.; Global Payments, Inc.; Pathfinder Payment Solutions, Inc.; Francis David Corp. d/b/a Electronic Merchant Systems; Global Connect, LLC) | CFPB claims against them were **dismissed Aug 25, 2017** as a discovery sanction. Not banned. (Varinderjit Bagga was voluntarily dismissed.) | https://www.consumerfinance.gov/enforcement/actions/universal-debt-payment-solutions-llc-et-al/ |
| **Joelle J. Leclaire** (Delaware Solutions case) | Named as **relief defendant only**, not as a banned collector. | https://www.ftc.gov/legal-library/browse/cases-proceedings/152-3136-x160009-delaware-solutions |
| **June Fleming** (The Primary Group case) | Named defendant, but the Jun 16, 2016 court order verified in this pass names only The Primary Group Inc. and Gail Daniels. Fleming's ban status **not verified** — do not assert it. | https://www.ftc.gov/legal-library/browse/cases-proceedings/1423158-primary-group |
| **Dequan M. Sicard** (Alliance Law Group case) | The Dec 2017 FTC announcement states litigation **continued** against Sicard after the other defendants settled. Ban status not verified in this pass — do not assert it. (He does appear in the third-party Appendix list; that is the publisher's claim, not a verified order.) | https://www.insidearm.com/news/00043533-ftc-bans-three-scammers-posing-debt-colle/ |
| **Global Circulation, Inc. — "proposed" language** | The FTC's May 1, 2025 announcement called the order "proposed," and some May 2025 coverage repeats that word. The court **entered the final Permanent Injunction and Monetary Judgment on May 9, 2025** (Doc. 35), so the ban is final — but cite the May 9 order, not the May 1 "proposed" announcement, as the authority. | https://www.ftc.gov/system/files/ftc_gov/pdf/DE%2035%20-%20Stipulated%20Final%20Order%20for%20Permanent%20Injunction%20and%20Monetary%20Judgment%20with%20attachments.pdf |
| **"37 banned collectors" (Masters Credit)** | Third-party count ("last checked November 24, 2026"), not an FTC figure. The FTC page as fetched Dec 4, 2026 shows 14 case entries. The 37 figure could not be reconciled to the live page and is **not verified**. | https://www.masterscredit.com/2025/08/11/banned-debt-collectors-full-ftc-list-how-to-protect-your-credit-in-2025/ |
| **MyBreadMoney / other blog "banned" lists** | Third-party roundups that mix FTC bans, CFPB bans, MCA-only bans (RCG), and pending cases. Useful as leads only; every entry needs the underlying order checked. | https://www.mybreadmoney.com/banned-debt-collectors-you-should-avoid-in-2025/ |

---

## 5. How an agent checks a collector (operational summary)

- **Single best first check (FTC):** https://www.ftc.gov/legal-library/browse/cases-proceedings/banned-debt-collectors — search the page for the name. If present, open the case page and confirm ban language + the linked order. **Caveat:** the page lags (Global Circulation, May 2025, missing as of Dec 4, 2026), so a miss here is not conclusive.
- **Second check (FTC Legal Library search):** https://www.ftc.gov/legal-library/browse/cases-proceedings — search by name across all cases, including pending ones (a pending case with only a TRO/complaint = NOT banned).
- **CFPB check:** https://www.consumerfinance.gov/enforcement/actions/ — search by name; open the action page; look for "permanently bans" in the order summary. No ban filter exists; each action must be read.
- **No CSV/API:** neither agency offers a downloadable banned-list CSV or a ban-check API as of Dec 4, 2026. The CFPB enforcement database is HTML-only (361 results unfiltered); the FTC list is HTML-only.
- **State AGs:** NY, IL, PA and other AGs co-bring many of these cases; their press releases (e.g., ag.ny.gov) sometimes state bans plainly. Worth a parallel search for Buffalo/NY-based collectors in particular.
- **Red-flag rule for the Dispute OS:** if a collector on a consumer's report matches a banned name (or a known DBA/alias), the dispute should cite the ban order (case name + order date + link) and the collector should be reported to the FTC (ReportFraud.ftc.gov) and the CFPB — do not pay it.

---

## 6. Count reconciliation and what could NOT be verified

### Corrected counts (supersede the TL;DR draft figures)

- **FTC verified:** the table in Section 2 totals **104 named defendants** across 19 rows / 18 cases (the National Landmark matter is split across 2 rows). The "100" figure in the TL;DR above is stale arithmetic — **use 104**.
- **CFPB verified:** **32 full bans + 1 partial ban** (Section 3).
- **Grand total verified in this pass: 136 named defendants with full permanent debt-collection bans (104 FTC + 32 CFPB) + 1 partial ban (Performant Recovery, student loans only).**
- **Appendix (third-party compilation, Aug 2021):** publisher titles it "207 collectors"; the Appendix table in this file contains **208 rows** (verified by line count) — a 1-row discrepancy against the publisher's title that I could not resolve without the publisher's underlying data. Treat the appendix count as **~207–208, not exact**.

### What is missing / not verified

1. **CFPB completeness:** because the CFPB has no consolidated list, the 32 CFPB bans are a verified lower bound. Other CFPB debt-collection orders may contain bans I did not reach (the database holds 361 actions; this pass targeted known debt-collection matters). A full census would require reading every debt-collection action page.
2. **FTC banned-page lag:** Global Circulation (final order May 9, 2025) is absent from the FTC's own banned page as of Dec 4, 2026. Other 2025–2026 bans may likewise be missing; the FTC Legal Library and press releases should be re-checked on each use.
3. **Appendix not individually re-verified:** the ~207-name CollectionAdvisor compilation (Aug 2021) was reproduced from the publisher's page; each row links to an FTC case/order on that page, but I verified only the cases in Section 2 at the order level. Rows in the appendix that are not also in Section 2 (mostly pre-2016 check-processing and early phantom-debt cases) carry the publisher's claim only. Known soft spots: Dequan M. Sicard (litigation was still pending when announced), and any row where the underlying order banned the defendant from a *related* activity rather than debt collection itself.
4. **Exact dates not pinned down:** RCG/Braun judgment (reported Feb 2024; exact order date not verified); Northern Resolution stipulated-judgment entry date (announced Jul 25, 2019 as proposed settlements); National Landmark final order month (Dec 2021 press release; exact day not recorded in the fetched summary).
5. **State-AG-only bans not covered:** e.g., the NY AG's ban of Andrew Fanelli / Northwood Asset Management Group (mentioned in a 2022 NY AG release) was noted but not verified and is not counted. State-only bans are out of scope for this lane but would enlarge the total.
6. **"37 entries" (Masters Credit):** could not be reconciled with the live FTC page (14 case entries). Possibly counts individual defendants on an older crawl of the page; not verified, not used.
7. **No 2026 CFPB bans found:** the CFPB enforcement database's most recent debt-collection action found in this pass is Performant Recovery (Dec 9, 2024). Whether any CFPB debt-collection ban was issued in 2025–2026 was not established — the database should be re-searched by date.

### Method note

All sources were fetched as public web pages (browser text fetch / web search) on Dec 4, 2026. No sign-in was required for any source used. No paywalled source was needed. Every claim in Sections 2–4 carries its source URL in the same row.

---

## Appendix — Third-party compilation: "List of 207 Collectors Banned by the FTC" (CollectionAdvisor, Aug 8, 2021)

**Status: NOT individually re-verified in this pass.** Reproduced from the publisher's page so the Dispute OS has the broadest name coverage in one place. On the source page each row links to an FTC case page ("View case") and the underlying order ("View order") — those links are the verification path for any name used in a dispute. Names that also appear in Section 2 (verified) are the reliable core; the rest carry the publisher's claim only.

**Source for the whole table:** https://www.collectionadvisor.com/daily-debt-news/2334-list-of-207-collectors-banned-by-the-ftc (published Aug 8, 2021; fetched Dec 4, 2026). **Count note:** the publisher titles the list "207"; the table below contains 208 rows (verified by line count) — treat the total as ~207–208, not exact.

| Entity / individual banned (as published) |
|---|
| 4 Star Resolution LLC |
| 6P, LLC |
| 6P Management Corporation |
| 10D Holdings, Inc. |
| Advanced Mediation Group, LLC |
| Alliance Law Group |
| American Check Procesing, Inc., a/k/a American Check Processing, Inc. |
| American Credit Adjusters, LLC |
| American Credit Crunchers, LLC |
| American Mutual Holdings, Inc. |
| Andre Keith Sanders |
| Andrew Shaevel |
| Angela Burdorf |
| Angela J. Triplett |
| Ankh Ali |
| Anthony Coppola |
| ARM WNY, LLC, also d/b/a Accredited Receivables Management |
| Apex National Services, LLC |
| Ashton Asset Management, Inc. |
| Asset & Capital Management Group |
| Audubon Financial Bureau LLC, also d/b/a AFB |
| Aziza Ali |
| BAM Financial, LLC |
| Barry Sussman |
| Bobalew, LLC |
| Bobalew Management Corporation |
| Bonafied Payment Solutions, Inc. |
| Braclaire Management, LLC also d/b/a Clear Credit Services, Clear Credit Solutions, Delaware Asset Management, Westwood Asset Management, Huntington Asset Management, Washington Recovery Services, and Delaware Solutions |
| Brett Fisher |
| Broadway Global Master, Inc. d/b/a BGM |
| Buffalo Staffing, Inc. |
| Capitol Exchange, LLC |
| Capital Security Investments, LLC |
| Carolina Orellana |
| Cedar Rose Holdings and Development, Inc. |
| Central Check Processing, Inc. |
| Central Processing Services, Inc. |
| Centro Natural |
| Chantelle Dickey |
| Charles Blakely III |
| Charles Dickey |
| Charles Glander |
| Charles Hutchins |
| Check Enforcement, Inc. |
| Check Fraud Service LLC |
| Check Investors, Inc. |
| Check Processing, Inc. |
| Check Solution Services Inc. |
| Check Systems, LLC |
| CHM Capital Group, LLC, also d/b/a Capital Harris Miller & Associates |
| Chris Lenyszyn |
| Commercial Receivables Acquisition, Inc., also d/b/a Commercial Recovery Authority, Inc.; and The Forwarding Company |
| Commercial Recovery Systems, Inc |
| Credit Clear Solutions, LLC |
| Credit MP, LLC |
| Credit Source Plus, LLC (a Georgia company) |
| Credit Source Plus, LLC (an Ohio company) |
| Crown Funding Company, LLC |
| Damian Biondi |
| Daryl M. Hall |
| David Carr |
| David Cohen |
| David J. Devany |
| David M. Hynes, II a/k/a David M. Hynes, Jr. |
| Debtcom, Inc., also d/b/a Cole, Tanner, & Wright |
| DeMarra J. Massey |
| Dequan M. Sicard — ⚠️ see Section 4 flag: litigation was still pending against Sicard when the settlement was announced; ban not verified |
| Diane L. Bella |
| Diverse Financial Enterprises, Inc. |
| Domenico D'Angelo, also known as Dominick D'Angelo |
| Dorian Wills |
| Ebeeze, LLC |
| eCapital Services, LLC |
| Eric J. Sanne |
| Ernest Smith |
| Everton Financial, LLC |
| Federal Check Processing, Inc. |
| Federal Processing, Inc. |
| Federal Processing Services, Inc. |
| Federal Recoveries, LLC |
| Flowing Streams, F.S., Inc. |
| Forensic Case Management Services, Inc., also d/b/a Commercial Investigations, Inc.; Commercial Recovery Solutions, Inc.; and Rumson, Bolling and Associates |
| Fourstar Revenue Management LLC |
| Frank E. Lindstrom, Jr. |
| Freestar World, LLC |
| Gail Daniels |
| Gaurav Mohindra |
| Gerald Wright |
| Glentis Wallace |
| Global Acceptance, LLC |
| Global Asset Financial Services Group, LLC |
| Global Processing Solutions, LLC |
| Goldberg Maxwell, LLC |
| Goldman Schwartz Inc., also d/b/a Goldman Schwartz, Lieberman & Stein |
| Green Fidelity Allegiance, Inc. |
| Gregory MacKinnon |
| Hardco Holding Group LLC |
| Harris County Check Recovery Inc. |
| Heather True |
| Heritage Capital Services, LLC |
| Heritage Management Services, LLC |
| Hirsh Mohindra |
| HKM Funding, Ltd., in its capacity as manager of CHM Capital Group, LLC |
| Hope V. Wilson |
| Hylan Asset Management LLC |
| In-Arabia Solutions, Inc. |
| Interchex Systems, LLC |
| International Recovery Service LLC |
| Intrinsic Solutions, LLC |
| Jacob E. Kirbis |
| Jahaan McDuffie |
| James S. Hynes |
| James Novella |
| Jaredco, Inc. |
| Jason R. Begley |
| Javier Sumbre |
| Jennifer Zamora |
| Jeremy Scinta |
| Jessica Anzola |
| Jim Tran Phelps |
| John Williams |
| Jon E. Purizhansky |
| Joseph C. Bella, III |
| Joseph Ciffa |
| Kelly S. Brace |
| Kenneth Moody |
| Kevin Medley |
| Kirit Patel |
| Lamar Snow |
| K.I.P., LLC |
| Legal Financial Consulting, LLC |
| Lisa J. Jeter |
| LLI Business Innovations, LLC |
| Lorena Quiroz-Hynes a/k/a Lorena Quiroz and Lorena Hynes |
| Luis A. Shaw |
| Luis O. Carrera |
| Mark Briandi |
| Maurice Sessum |
| Merchant Recovery Service, Inc. |
| Midwestern Alliance, LLC |
| Mirage Distribution, LLC |
| Mitchell & Maxwell, LLC |
| Morgan Jackson, LLC |
| Mullins & Kane, LLC |
| National Check Registry, LLC |
| National Client Services LLC, also d/b/a AFS Legal Services, AFS Services, Account Financial Services, and Account Financial Solutions |
| National Payment Processing LLC |
| National Processors Group, LLC |
| Nationwide Check Processing, Inc., a/k/a National Processing Services |
| Nationwide Payment Processors, LLC |
| Nichole C. Anderson |
| North Center Collections, Inc. |
| Omar Hussain |
| Omar Smith |
| One FC, LLC |
| Pacific Capital Holdings, Inc., f/k/a Charles Hunter Miller & Associates, Inc., and also d/b/a Pacific Capital |
| Payment Management Solutions, Inc. |
| Performance Payment Processing, LLC |
| Pinnacle Payment Services, LLC |
| Pioneer Capital Services, LLC |
| Platium Express, LLC |
| Preetesh Patel |
| Premier Debt Acquisitions LLC, also d/b/a PDA Group LLC |
| Premium Express Processing, LLC (a Georgia company) |
| Premium Express Processing, LLC (an Ohio company) |
| Prizm Debt Solutions LLC, also d/b/a PDS, LLC |
| Profile Management, Inc. |
| Rapid Resolution, LLC |
| Regional Asset Maintenance, LLC |
| Robert Heidenreich |
| Roberto Llaury |
| S&H Fincancial Group Inc. [sic — publisher's spelling] |
| Samuel Sole and Associates, LLC, also d/b/a SSA Group LLC and Imperial Processing Solutions |
| Sanders Law, P.A. |
| Sanders Legal Group, P.A. |
| SJ Capitol, LLC |
| Solidus Group, LLC |
| Solidus Solutions, LLC |
| Solution Processing, LLC |
| Specialized Recovery, Inc., also d/b/a Joseph, Steven & Associates; and Specialized Debt Recovery, Inc. |
| Stark Law, LLC, also d/b/a Stark Recovery |
| Stark Legal, LLC |
| Starlette Foster |
| State Check Processing, Inc. |
| Sumore, LLC |
| Susana Sumbre |
| TACS I, LLC |
| TACS II, LLC |
| TACS III, LLC |
| Thai Han |
| The G. Wright Group Inc., also d/b/a The Wright Group |
| The Primary Group Inc. |
| Timothy L. Ford |
| Tobias Boyland |
| Trans America Consumer Solutions, LLC |
| Travell Thomas |
| Unified Global Group, LLC |
| United Check Processing, Inc. |
| US Check Processing, Inc., a/k/a U.S. Check Processing, Inc. |
| Vantage Point Services, LLC |
| Varang K. Thaker |
| Velocity Payment Solutions, LLC |
| Wayne W. Lunsford |
| Western Capital Group, Inc. |
| William Moses |
| Williams, Scott & Associates, LLC |
| Windfall Management Systems, LLC |
| WSA, LLC also d/b/a Warrant Services Association |

*End of file. Research date: December 4, 2026.*
