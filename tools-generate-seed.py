#!/usr/bin/env python3
"""Generate data/seed-data.json from the Python lists in build-consumer-law-sheet.py.
No data is retyped here — it is parsed out of that file's lists."""
import importlib.util, json, re, sys
from datetime import datetime, timezone

spec = importlib.util.spec_from_file_location("sheetbuild", "/home/hatch/workspace/tools/build-consumer-law-sheet.py")
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)

def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-") or "item"

def rows_to_dicts(rows, fields):
    out = []
    for r in rows[1:]:
        out.append(dict(zip(fields, r)))
    return out

videos = rows_to_dicts(mod.VIDEOS, ["id", "creator", "title", "url", "length_views", "documents_shown", "key_tactic"])
cases = rows_to_dicts(mod.CASES, ["topic", "case", "court_year", "holding", "why_it_matters", "source"])
for c in cases:
    c["id"] = slug(c["case"])
claims = rows_to_dicts(mod.CLAIMS, ["rank", "claim", "statute", "elements", "evidence", "why_illegal"])
for c in claims:
    c["rank"] = int(c["rank"])
    c["id"] = str(c["rank"])
definitions = rows_to_dicts(mod.DEFINITIONS, ["term", "definition", "definition_type", "source", "how_it_applies"])
for d in definitions:
    d["id"] = slug(d["term"])
cfpb = rows_to_dicts(mod.CFPB, ["id", "respondent", "date", "action", "conduct", "money", "source"])
for c in cfpb:
    if not re.match(r"^E\d+$", c["id"]):
        c["id"] = slug(c["id"])
statutes = rows_to_dicts(mod.STATUTES, ["statute", "section", "what_it_does", "private_right_of_action", "source"])
for s in statutes:
    s["id"] = slug(s["section"])

USER_SOURCE = "User-provided — Promise's Master Consumer Law Litigation & Credit Dispute Dataset (Dec 4, 2026); citations not independently re-verified"
litigation = rows_to_dicts(mod.LITIGATION, ["number", "claim", "statute", "statutory_wording", "essential_elements", "standing_cure", "defenses", "rebuttal", "case_law"])
for c in litigation:
    c["number"] = int(c["number"])
    c["id"] = slug(c["claim"])
    c["source"] = USER_SOURCE
blueprint = rows_to_dicts(mod.BLUEPRINT, ["requirement", "dismissal_defect", "factual_cure", "case_authority"])
for b in blueprint:
    b["id"] = slug(b["requirement"])
    b["source"] = USER_SOURCE

readme = [line for line in mod.README if line and line[0].strip()]

data = {
    "meta": {
        "source": "Consumer Law — Suing Debt Collectors Pro Se (Database)",
        "spreadsheet_id": mod.SID,
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "generated_from": "build-consumer-law-sheet.py lists (VIDEOS, CASES, CLAIMS, DEFINITIONS, CFPB, STATUTES, README, LITIGATION, BLUEPRINT)",
        "counts": {
            "videos": len(videos), "cases": len(cases), "claims": len(claims),
            "definitions": len(definitions), "cfpb_actions": len(cfpb), "statutes": len(statutes),
            "litigation_claims": len(litigation), "pleading_blueprint": len(blueprint),
        },
    },
    "videos": videos,
    "cases": cases,
    "claims": claims,
    "definitions": definitions,
    "cfpb_actions": cfpb,
    "statutes": statutes,
    "litigation_claims": litigation,
    "pleading_blueprint": blueprint,
    "readme": readme,
}
with open("/home/hatch/workspace/tools/consumer-law-api/data/seed-data.json", "w") as f:
    json.dump(data, f, indent=2, ensure_ascii=False)
print(json.dumps(data["meta"]["counts"], indent=2))
print("case ids sample:", [c["id"] for c in cases[:3]])
print("statute ids sample:", [s["id"] for s in statutes[:3]])
print("cfpb ids:", [c["id"] for c in cfpb])
