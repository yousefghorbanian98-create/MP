#!/usr/bin/env python3
"""INV-09 — ماتریس پذیرش ماشین‌ساز: هر operation در `routes.json` کجا ادعا می‌شود؟

# شکافِ واقعی که این اسکریپت باز کرد

`routes.json` **۱۶۳ operation** دارد. crosswalkهای INV-02/INV-03 روی هم ۵۲ مسیر را
نام می‌برند. تا امروز هیچ‌کس نمی‌پرسید «آن ۱۱۱ مسیر باقی‌مانده کجاست؟» — یعنی
ماتریس پذیرش (`INV-09`) که در TODO خواسته شده بود، عملاً یک سند بود بدونِ حساب.

این اسکریپت هر operation را دقیقاً در یکی از این سبدها می‌گذارد و **شاهدِ هر سبد را
از خودِ مخزن دوباره می‌سنجد**:

| سبد | معنی | سنجش |
|---|---|---|
| `PAGE` | یک ردیف crosswalk (صفحهٔ عضو/کارکنان) این مسیر را ادعا می‌کند | مسیر در `apis_used` ردیف باشد |
| `STUDIO` | `studio/src/lib/api.ts` این مسیر را صدا می‌زند (بدون ردیف صفحه) | `/domain/` و `/tail` هر دو در api.ts |
| `NATIVE` | کلاینت Flutter (`mp-app/client/lib/**/*.dart`) مسیر را صدا می‌زند | توکن مسیر در همان فایل Dart |
| `OPS` | مسیر عملیاتی/نشست: `auth/*`, `health`, `metrics`, `updates` | پیشوند ثابت از واژگان |
| `API_ONLY` | هیچ‌کس صدا نمی‌زند | ورودی اجباری در `api-only.json` با دسته و دلیل |

`API_ONLY` سبدِ زباله نیست: هر ردیف باید در `api-only.json` با یکی از دسته‌های بسته
(`gateway-callback`, `ops-endpoint`, `no-client-callsite`) و دلیل ≥۲۰ نویسه باشد. اگر
شمردنِ این سبد زیاد شد، خودش **یافته** است، نه چیزی که پنهان شود.

ستون‌های نقش از `routes.json` می‌آیند و «نقش غیرمجاز» از `contract-matrix-raw.json`
(اجرای زندهٔ قبلی) ثابت می‌شود؛ کهنگی آن artifact در `RELEASE-READINESS.md` ثبت است.

استفاده:

    python3 scripts/inv09_acceptance.py --write   # بازتولید matrix
    python3 scripts/inv09_acceptance.py           # بررسی (پیش‌فرض)
"""

# ruff: noqa: S603 — تنها فرمان git/pytest نیست؛ فقط خواندن فایل است
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ROUTES = ROOT / "mp-app" / "backend" / "api" / "routes.json"
STUDIO_API = ROOT / "mp-app" / "studio" / "src" / "lib" / "api.ts"
MEMBER_CROSSWALK = ROOT / "evidence" / "2026-11-27" / "INV-02" / "member-capability-crosswalk.json"
STAFF_CROSSWALK = ROOT / "evidence" / "2026-11-27" / "INV-03" / "staff-page-crosswalk.json"
CLIENT_LIB = ROOT / "mp-app" / "client" / "lib"
# اثبات «نقش غیرمجاز» دو منبع دارد و هر دو خوانده می‌شوند:
#   ۱) `contract-matrix-raw.json` — سنجش زندهٔ ۲۰۲۶-۱۱-۲۱ (مولدش بیرون مخزن است)؛
#   ۲) `denied-proof.json` — سنجش زندهٔ operationهایی که بعد از آن تاریخ اضافه
#      شده‌اند (دور ۲۴: سه مسیر پوش G41). بدون منبع دوم، INV-09 برای مسیر تازه
#      «اثبات ندارد» می‌داد — و همان پیام درست بود.
DENIED_PROOF_FILES = [
    ROOT / "evidence" / "2026-11-27" / "G41" / "denied-proof.json",
]
# مکمل‌های زندهٔ contract-matrix (دور ۲۶): هر دور تازه که operation اضافه می‌کند،
# یک فایل با **تاریخ خودش** می‌سازد (`scripts/contract_matrix_supplement.py`) تا
# snapshot ۲۰۲۶-۱۱-۲۱ بازنویسی نشود و «سنجش زنده» به «سنجشِ نوشته‌شده» تبدیل نشود.
DENIED_PROOF_FILES += sorted(
    (ROOT / "docs" / "MuscleParadise" / "audit" / "evidence" / "after").glob(
        "contract-matrix-supplement-*.json"
    )
)
CONTRACT_MATRIX = (
    ROOT / "docs" / "MuscleParadise" / "audit" / "evidence" / "after" / "contract-matrix-raw.json"
)
OUT_DIR = ROOT / "evidence" / "2026-11-27" / "INV-09"
OUT_JSON = OUT_DIR / "acceptance-matrix.json"
OUT_MD = OUT_DIR / "acceptance-matrix.md"
API_ONLY_FILE = OUT_DIR / "api-only.json"

CLAIMS = ("PAGE", "STUDIO", "NATIVE", "OPS", "API_ONLY")
API_ONLY_CATEGORIES = ("gateway-callback", "ops-endpoint", "no-client-callsite")
OPS_PREFIXES = (
    "/api/v1/auth/",
    "/api/v1/health",
    "/api/v1/metrics",
    "/api/v1/updates/",
    "/health",
)


def _segs(path: str) -> list[str]:
    return [s for s in path.split("/") if s and not s.startswith("{")]


def _tail(path: str) -> str:
    return _segs(path)[-1] if _segs(path) else ""


def _domain(path: str) -> str:
    segs = _segs(path)
    return segs[2] if len(segs) > 2 else ""


def _json(path: Path) -> dict:
    return json.loads(path.read_text(encoding="utf-8"))


def _crosswalk_claims() -> dict[str, str]:
    claims: dict[str, str] = {}
    for path, prefix in ((MEMBER_CROSSWALK, "MEMBER"), (STAFF_CROSSWALK, "STAFF")):
        for row in _json(path)["rows"]:
            for api in row["apis_used"]:
                claims.setdefault(api, f"{prefix}:{row['key']}")
    return claims


def _contract_index() -> dict[tuple[str, str], list[dict]]:
    index: dict[tuple[str, str], list[dict]] = {}
    for source in [CONTRACT_MATRIX, *DENIED_PROOF_FILES]:
        if not source.is_file():
            continue
        for record in _json(source)["rows"]:
            if "method" not in record:
                continue
            index.setdefault((record["method"].upper(), record["path"]), []).append(record)
    return index


def _native_callsites() -> dict[str, str]:
    """مسیرهایی که کلاینت Flutter صدا می‌زند — با توکن مسیر، نه با حدس دامنه."""
    callsites: dict[str, str] = {}
    if not CLIENT_LIB.is_dir():
        return callsites
    files = sorted(CLIENT_LIB.rglob("*.dart"))
    texts = {path: path.read_text(encoding="utf-8", errors="ignore") for path in files}
    for path in _json(ROUTES)["operations"]:
        tail_segment = f"/{_tail(path['path'])}"
        domain = _domain(path["path"])
        for file, text in texts.items():
            if f"{domain}{tail_segment}" in text or (
                tail_segment != "/" and tail_segment in text and domain in text
            ):
                callsites[path["path"]] = str(file.relative_to(ROOT))
                break
    return callsites


def build() -> dict:
    operations = _json(ROUTES)["operations"]
    claims = _crosswalk_claims()
    studio = STUDIO_API.read_text(encoding="utf-8")
    native_callsites = _native_callsites()
    contract = _contract_index()

    rows = []
    for op in operations:
        path, method = op["path"], op["method"].upper()
        claim, claim_key, evidence = "API_ONLY", "", ""
        if path in claims:
            claim, claim_key = "PAGE", claims[path]
            evidence = (
                "evidence/2026-11-27/INV-02/member-capability-crosswalk.json"
                if claim_key.startswith("MEMBER")
                else "evidence/2026-11-27/INV-03/staff-page-crosswalk.json"
            )
        elif path.startswith(OPS_PREFIXES):
            claim, claim_key = (
                "OPS",
                path.split("/api/v1/")[-1].split("/")[0] if "/api/v1/" in path else path,
            )
            evidence = "mp-app/backend/api/routes.json"
        elif f"/{_domain(path)}/" in studio and f"/{_tail(path)}" in studio:
            claim, claim_key, evidence = (
                "STUDIO",
                _tail(path),
                "mp-app/studio/src/lib/api.ts",
            )
        elif path in native_callsites:
            claim, claim_key = "NATIVE", _tail(path)
            evidence = native_callsites[path]
        else:
            evidence = "evidence/2026-11-27/INV-09/api-only.json"

        records = contract.get((method, path), [])
        denied = sorted(
            {
                f"{r['role']}:{r['status']}"
                for r in records
                if r.get("role") and r.get("classification") == "denied"
            }
        )
        anonymous_denied = sorted(
            {
                f"anonymous:{r['status']}"
                for r in records
                if not r.get("role") and r.get("classification") == "denied"
            }
        )
        allowed = sorted(op.get("roles") or [])
        rows.append(
            {
                "method": method,
                "path": path,
                "claim": claim,
                "claim_key": claim_key,
                "allowed_roles": allowed,
                "anonymous": op.get("anonymous", ""),
                "guards": sorted(op.get("guards") or []),
                "denied_proof": denied[0]
                if denied
                else (anonymous_denied[0] if anonymous_denied else ""),
                "evidence": evidence,
            }
        )

    rows.sort(key=lambda r: (r["path"], r["method"]))
    counts = {claim: sum(1 for r in rows if r["claim"] == claim) for claim in CLAIMS}
    return {"operations": rows, "counts": counts}


def render(data: dict) -> str:
    lines = [
        "# INV-09 — ماتریس پذیرش operation‌ها",
        "",
        "> تولیدشده با `scripts/inv09_acceptance.py --write`؛ بازبینی با همان اسکریپت بدون فلگ.",
        "> هر operation در `routes.json` دقیقاً یک سبد دارد و شاهد هر سبد از خود مخزن سنجیده می‌شود.",
        "",
        "MATRIX_GENERATED_BY: scripts/inv09_acceptance.py",
        f"MATRIX_OPERATIONS: {len(data['operations'])}",
        "MATRIX_COUNTS: " + " ".join(f"{k}={v}" for k, v in data["counts"].items()),
        "",
        "| متد | مسیر | سبد | کلید/صداکننده | نقش مجاز | گارد | نقش غیرمجاز (اثبات) | شاهد |",
        "|---|---|---|---|---|---|---|---|",
    ]
    for r in data["operations"]:
        lines.append(
            f"| {r['method']} | `{r['path']}` | {r['claim']} | {r['claim_key'] or '—'} | "
            f"{', '.join(r['allowed_roles']) or '—'} | {', '.join(r['guards']) or '—'} | "
            f"{r['denied_proof'] or '—'} | `{r['evidence']}` |"
        )
    lines.append("")
    return "\n".join(lines)


def check() -> list[str]:
    problems: list[str] = []
    for path in (
        ROUTES,
        STUDIO_API,
        MEMBER_CROSSWALK,
        STAFF_CROSSWALK,
        OUT_JSON,
        OUT_MD,
        API_ONLY_FILE,
    ):
        if not path.is_file():
            problems.append(f"فایل لازم نیست: {path.relative_to(ROOT)}")
    if problems:
        return problems

    data = build()
    stored = _json(OUT_JSON)
    if stored != data:
        problems.append("acceptance-matrix.json با بازتولید نمی‌خواند — `--write` را اجرا کنید")

    if render(data) != OUT_MD.read_text(encoding="utf-8"):
        problems.append("acceptance-matrix.md با بازتولید نمی‌خواند — `--write` را اجرا کنید")

    operations = _json(ROUTES)["operations"]
    expected = {(o["method"].upper(), o["path"]) for o in operations}
    seen = {(r["method"], r["path"]) for r in data["operations"]}
    if len(seen) != len(data["operations"]):
        problems.append("ردیف تکراری در ماتریس")
    if expected - seen:
        problems.append(f"{len(expected - seen)} operation در ماتریس نیست")
    if seen - expected:
        problems.append(f"{len(seen - expected)} ردیف در routes.json نیست")

    api_only_spec = _json(API_ONLY_FILE)["rows"]
    spec = {(row["method"], row["path"]): row for row in api_only_spec}
    if len(spec) != len(api_only_spec):
        problems.append("api-only.json ردیف تکراری دارد")
    for key, row in spec.items():
        if row.get("category") not in API_ONLY_CATEGORIES:
            problems.append(f"api-only {key[1]}: دسته ناشناس «{row.get('category')}»")
        if len(row.get("why", "")) < 20:
            problems.append(f"api-only {key[1]}: دلیل کوتاه‌تر از ۲۰ نویسه")

    api_only_rows = {
        (r["method"], r["path"]) for r in data["operations"] if r["claim"] == "API_ONLY"
    }
    if api_only_rows - set(spec):
        missing = sorted(api_only_rows - set(spec))
        problems.append(
            "API_ONLY بدون ورودی در api-only.json: " + ", ".join(p for _, p in missing[:5])
        )
    if set(spec) - api_only_rows:
        extra = sorted(set(spec) - api_only_rows)
        problems.append(
            "api-only.json برای مسیری که API_ONLY نیست: " + ", ".join(p for _, p in extra[:5])
        )

    for row in data["operations"]:
        if row["claim"] not in CLAIMS:
            problems.append(f"{row['path']}: سبد ناشناس {row['claim']}")
        if not row["evidence"] or not (ROOT / row["evidence"]).is_file():
            problems.append(f"{row['path']}: شاهد موجود نیست ({row['evidence']})")
        token_guard = bool({"metrics_token", "api_token"} & set(row.get("guards") or []))
        if row["anonymous"] != "always" and not row["allowed_roles"] and not token_guard:
            problems.append(f"{row['path']}: نقش مجاز خالی است (و گارد توکنی هم ندارد)")
        if row["anonymous"] != "always" and not row["denied_proof"]:
            problems.append(f"{row['path']}: اثبات نقش غیرمجاز ندارد (contract-matrix)")

    # شاهدِ سبدِ STUDIO باید واقعاً در api.ts باشد (نه فقط ادعا)
    studio = STUDIO_API.read_text(encoding="utf-8")
    for row in data["operations"]:
        if row["claim"] == "STUDIO" and f"/{_domain(row['path'])}/" not in studio:
            problems.append(f"{row['path']}: STUDIO ادعا شده ولی دامنه در api.ts نیست")

    return problems


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="INV-09 acceptance matrix")
    parser.add_argument("--write", action="store_true", help="بازتولید فایل‌های ماتریس")
    args = parser.parse_args(argv)

    if args.write:
        data = build()
        OUT_DIR.mkdir(parents=True, exist_ok=True)
        OUT_JSON.write_text(
            json.dumps(data, ensure_ascii=False, indent=2, sort_keys=True) + "\n",
            encoding="utf-8",
        )
        OUT_MD.write_text(render(data), encoding="utf-8")
        print(f"WROTE {OUT_JSON.relative_to(ROOT)} ({len(data['operations'])} operations)")
        print("COUNTS " + " ".join(f"{k}={v}" for k, v in data["counts"].items()))
        return 0

    problems = check()
    if problems:
        print(f"INV-09 FAILED ({len(problems)} مشکل):")
        for problem in problems:
            print(f"  - {problem}")
        return 1
    data = build()
    print("INV-09 OK: " + " ".join(f"{k}={v}" for k, v in data["counts"].items()))
    return 0


if __name__ == "__main__":
    sys.exit(main())
