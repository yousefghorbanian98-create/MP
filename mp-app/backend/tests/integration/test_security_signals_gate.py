"""G44 `SECURITY_SIGNALS_VISIBLE` — CI-CVE-01/02 را از «قول» به «قرارداد» می‌برد.

# چرا این گیت

تصمیم مالک ۲۰۲۶-۱۱-۲۹ دو نصف داشت و نصف دومش خطرناک‌تر است:

- **CI-CVE-01:** «CVE تازه CI را قرمز نکن.» ← می‌تواند به «کسی گزارش را نخواند» تبدیل شود.
- **CI-CVE-02:** «فقط کامیت‌های تازه قرمز شوند.» ← می‌تواند به «تاریخچه سنجیده نشود» تبدیل شود.

این گیت همان دو دام را می‌بندد، بدون این‌که تصمیم را برگرداند:

1. **۹۰ روز، سخت‌گیر:** هر ردیف بازِ بیش از ۹۰ روز ⇒ قرمز. «گزارش» مجاز است،
   «فراموشی» نه. عدد ۹۰ در سند و در گیت یکی است.
2. **هشدار واقعاً ساخته می‌شود:** `scripts/pip_audit_report.py` با ورودی واقعی
   اجرا می‌شود و باید `::warning::` بدهد؛ به‌علاوه step در workflow با
   `continue-on-error: true` و artifact تعریف شده باشد (اگر کسی `|| true` را
   بی‌صدا حذف کند یا artifact را بردارد، این گیت قرمز می‌شود).
3. **تاریخچهٔ گیتلکس واقعاً سنجیده می‌شود:** `GITLEAKS_BASELINE_AT` وجود دارد،
   آن SHA در این checkout هست، `--log-opts` استفاده می‌شود، `--no-git` **جدا**
   اجرا می‌شود (چون تاریخچه را نمی‌بیند) و checkout `fetch-depth: 0` دارد —
   بدون این، `--log-opts` در CI با «bad revision» می‌شکست و هیچ‌کس نمی‌فهمید.

# چه چیزی اثبات نمی‌کند

- این‌که کسی ردیف‌ها را *بخواند*: فقط این‌که نتواند بی‌صدا کهنه کند.
- این‌که Dependabot واقعاً تفکیک شده: ردیف دسته‌ای عمداً مجاز است (باز، با شمارش).
"""

from __future__ import annotations

import json
import re
import subprocess
import sys
from datetime import UTC, datetime
from pathlib import Path

import yaml

REPO = Path(__file__).resolve().parents[4]
QUEUE = REPO / "docs" / "MuscleParadise" / "SECURITY-REVIEW-QUEUE.md"
WORKFLOW = REPO / ".github" / "workflows" / "staging.yml"
REPORT_SCRIPT = REPO / "scripts" / "pip_audit_report.py"

MAX_OPEN_DAYS = 90

# مسیرهای artifact همان‌طور که در workflow نوشته شده‌اند؛ فقط برای **مقایسهٔ رشته**.
# `# nosec B108` چون bandit هر رشتهٔ /tmp را «فایل موقت ناامن» می‌بیند — این‌جا
# هیچ فایلی ساخته نمی‌شود، فقط YAML خوانده می‌شود.
AUDIT_JSON = "/tmp/pip-audit.json"  # noqa: S108  # nosec B108
AUDIT_ROWS = "/tmp/pip-audit-rows.md"  # noqa: S108  # nosec B108
HISTORY_LOG = "/tmp/gitleaks-history.txt"  # noqa: S108  # nosec B108
CLOSED_DECISIONS = {"fixed", "false-positive"}
DECISIONS = {"open", "fix-planned", "accepted-risk", "fixed", "false-positive"}
SEVERITIES = {"critical", "high", "moderate", "low", "unknown"}


def _parse_day(value: str) -> datetime:
    """تاریخ ISO را aware می‌خواند (DTZ: تاریخِ بی‌منطقه، منبع باگ ماه/سال است)."""
    return datetime.strptime(value, "%Y-%m-%d").replace(tzinfo=UTC)


def _queue_rows() -> list[dict[str, str]]:
    """ردیف‌های جدول اصلی سند را می‌خواند (جدول واژه‌نامه با `|---|---|` جدا می‌شود)."""
    text = QUEUE.read_text(encoding="utf-8")
    header = "| date | package | id | severity | decision | resolved |"
    assert header in text, "سرستون جدول بازبینی عوض شده — گیت قالب را نمی‌شناسد"

    rows: list[dict[str, str]] = []
    started = False
    for line in text.splitlines():
        if line.strip() == header:
            started = True
            continue
        if not started:
            continue
        if line.startswith("|---"):
            continue
        if not line.startswith("|"):
            if rows:
                break
            continue
        cells = [cell.strip() for cell in line.strip().strip("|").split("|")]
        assert len(cells) == 6, f"ردیف با {len(cells)} ستون: {line!r}"
        rows.append(
            dict(
                zip(
                    ["date", "package", "id", "severity", "decision", "resolved"],
                    cells,
                    strict=True,
                )
            )
        )
    return rows


def _steps() -> list[dict]:
    workflow = yaml.safe_load(WORKFLOW.read_text(encoding="utf-8"))
    return workflow["jobs"]["stack"]["steps"]


def test_queue_rows_are_well_formed():
    rows = _queue_rows()
    assert rows, (
        "SECURITY-REVIEW-QUEUE هیچ ردیفی ندارد — «خالی» فقط وقتی مجاز است که ابزار چیزی نیافته باشد"
    )
    seen: set[str] = set()
    for row in rows:
        _parse_day(row["date"])  # تاریخ واقعی، نه رشتهٔ دلبخواه
        assert row["id"], f"ردیف بدون شناسه: {row}"
        assert row["id"] not in seen, f"شناسهٔ تکراری در فهرست: {row['id']}"
        seen.add(row["id"])
        assert row["decision"] in DECISIONS, f"تصمیم ناشناس: {row['decision']}"
        assert row["severity"] in SEVERITIES, f"شدت ناشناس: {row['severity']}"
        if row["resolved"]:
            _parse_day(row["resolved"])
        if row["decision"] in CLOSED_DECISIONS:
            assert row["resolved"], (
                f"«{row['decision']}» بدون تاریخ بستن، یعنی ردیف ابدی باز: {row}"
            )


def test_no_entry_stays_open_longer_than_ninety_days():
    """پادزهر «قرمز نکن»: فهرست می‌تواند رشد کند، ولی نمی‌تواند کهنه بماند."""
    today = datetime.now(UTC).date()
    offenders = []
    for row in _queue_rows():
        if row["resolved"] and row["decision"] in CLOSED_DECISIONS:
            continue
        opened = _parse_day(row["date"]).date()
        age = (today - opened).days
        if age > MAX_OPEN_DAYS:
            offenders.append(f"{row['id']} ({row['package']}) — {age} روز باز")
    assert not offenders, (
        "ورودی امنیتی بیش از ۹۰ روز باز مانده — یا ببندید (fix/accepted-risk با تاریخ) "
        f"یا تصمیم مالک را ثبت کنید: {offenders}"
    )
    # عدد ۹۰ یک منبع دارد: هم در سند، هم این‌جا.
    doc = QUEUE.read_text(encoding="utf-8")
    assert "۹۰ روز" in doc, "سند دیگر ۹۰ روز را نمی‌گوید؛ گیت و سند از هم جدا شدند"


def test_report_script_turns_findings_into_warnings_and_rows(tmp_path):
    """هشدار و ردیفِ آماده از کد واقعی می‌آیند، نه از متنِ نوشته‌شده در workflow."""
    report = tmp_path / "audit.json"
    report.write_text(
        json.dumps(
            {
                "dependencies": [
                    {
                        "name": "demo-pkg",
                        "version": "1.2.3",
                        "vulns": [{"id": "PYSEC-2026-9999", "fix_versions": ["1.2.4"]}],
                    }
                ]
            }
        ),
        encoding="utf-8",
    )
    rows_out = tmp_path / "rows.md"
    summary = tmp_path / "summary.md"
    proc = subprocess.run(
        [
            sys.executable,
            str(REPORT_SCRIPT),
            str(report),
            "--rows-out",
            str(rows_out),
            "--step-summary",
            str(summary),
            "--today",
            "2026-11-29",
        ],
        capture_output=True,
        text=True,
        check=False,
    )
    assert proc.returncode == 0, proc.stderr
    assert "::warning::" in proc.stdout, "اسکریپت هیچ annotation نساخت"
    assert "PYSEC-2026-9999" in proc.stdout
    row_text = rows_out.read_text(encoding="utf-8")
    data_row = next(line for line in row_text.splitlines() if "PYSEC-2026-9999" in line)
    cells = [cell.strip() for cell in data_row.strip().strip("|").split("|")]
    assert cells == ["2026-11-29", "demo-pkg 1.2.3", "PYSEC-2026-9999", "unknown", "open", ""], (
        cells
    )
    assert "PYSEC-2026-9999" in summary.read_text(encoding="utf-8")

    # و ردیفِ خالی/ناموجود، «بی‌یافته» جا زده نمی‌شود.
    missing = subprocess.run(
        [sys.executable, str(REPORT_SCRIPT), str(tmp_path / "nope.json")],
        capture_output=True,
        text=True,
        check=False,
    )
    assert missing.returncode == 1, "گزارشِ نبوده باید غیرصفر برگردد، نه «صفر آسیب‌پذیری»"


def test_workflow_keeps_audit_visible():
    steps = _steps()
    audit = next(
        (step for step in steps if "Dependency audit" in str(step.get("name", ""))),
        None,
    )
    assert audit is not None, "step «Dependency audit» از staging.yml حذف شد"
    assert audit.get("continue-on-error") is True, (
        "تصمیم مالک: pip-audit غیرمسدودکننده است — ولی با continue-on-error، نه با || trueِ بی‌صدا"
    )
    script = str(audit.get("run", ""))
    assert "scripts/pip_audit_report.py" in script, "step دیگر هشدار/ردیف آماده نمی‌سازد"
    assert AUDIT_JSON in script  # رشتهٔ داخل YAML، نه ساخت فایل

    upload = next(step for step in steps if "Upload evidence" in str(step.get("name", "")))
    paths = str(upload.get("with", {}).get("path", ""))
    assert AUDIT_JSON in paths, "گزارش JSON در artifact نیست"
    assert AUDIT_ROWS in paths, "ردیف‌های آماده در artifact نیست"


def test_called_workflow_permissions_are_granted_by_the_caller():
    """درس run 46339528487: workflow صدا‌زده‌شده نمی‌تواند بیش از صدا‌زننده اجازه بگیرد.

    `staging.yml` برای انتشار نتیجهٔ اسکن `statuses: write` می‌خواهد؛ اگر `ci.yml`
    (که آن را با `workflow_call` صدا می‌زند) همان را در job ندهد، GitHub پیش از
    اجرا `startup_failure` می‌دهد — یعنی «هیچ stepی اجرا نشد» و هیچ لاگی هم نیست.
    """
    staging = yaml.safe_load(WORKFLOW.read_text(encoding="utf-8"))
    needed = staging.get("permissions") or {}
    if not needed:
        return
    caller = yaml.safe_load((REPO / ".github" / "workflows" / "ci.yml").read_text(encoding="utf-8"))
    staging_job = caller["jobs"]["staging"]
    granted = staging_job.get("permissions") or {}
    missing = {scope: level for scope, level in needed.items() if granted.get(scope) != level}
    assert not missing, f"job صدا‌زننده این دامنه‌ها را نمی‌دهد ⇒ startup_failure: {missing}"


def test_gitleaks_judges_new_commits_only_but_really_walks_history():
    workflow = yaml.safe_load(WORKFLOW.read_text(encoding="utf-8"))
    steps = workflow["jobs"]["stack"]["steps"]

    checkout = next(step for step in steps if "actions/checkout" in str(step.get("uses", "")))
    assert checkout.get("with", {}).get("fetch-depth") == 0, (
        "بدون fetch-depth: 0، `--log-opts=<baseline>..HEAD` در CI با «bad revision» می‌شکند"
    )

    secret = next(
        (step for step in steps if "Secret scan" in str(step.get("name", ""))),
        None,
    )
    assert secret is not None, "step «Secret scan» حذف شد"
    script = str(secret.get("run", ""))
    baseline = str(secret.get("env", {}).get("GITLEAKS_BASELINE_AT", ""))
    assert re.fullmatch(r"[0-9a-f]{7,40}", baseline), (
        f"GITLEAKS_BASELINE_AT معتبر نیست: {baseline!r}"
    )
    assert "--log-opts=" in script, "تاریخچه از baseline داوری نمی‌شود"
    assert "GITLEAKS_BASELINE_AT" in script, "متغیر baseline در فرمان استفاده نمی‌شود"
    assert "--no-git" in script, "اجرای درخت (بدون تاریخچه) باید صریح و جدا بماند"

    # درس run 46335939510: تصویر شناور (`:latest`) و مالکیت `/repo` داخل کانتینر،
    # اسکن تاریخچه را بی‌صدا می‌شکنند. هر دو باید در workflow قفل باشند.
    image = str(secret.get("env", {}).get("GITLEAKS_IMAGE", ""))
    assert re.search(r":v?\d+\.\d+", image), f"تصویر گیتلکس pin نشده است: {image!r}"
    assert "safe.directory" in script, (
        "بدون safe.directory، git داخل کانتینر «dubious ownership» می‌دهد"
    )
    assert HISTORY_LOG in script, "خروجی اسکن تاریخچه برای عیب‌یابی ذخیره نمی‌شود"

    upload = next(step for step in steps if "Upload evidence" in str(step.get("name", "")))
    paths = str(upload.get("with", {}).get("path", ""))
    assert HISTORY_LOG in paths, "لاگ اسکن تاریخچه در artifact نیست"

    # «آیا baseline در همین checkout هست؟» — در jobهایی که checkout کم‌عمق دارند
    # (مثل `backend` با fetch-depth پیش‌فرض ۱) قابل‌سنجش نیست و **نباید** قرمز کند:
    # گیتلکس در job دیگری (`stack`) با `fetch-depth: 0` اجرا می‌شود و همان‌جا
    # گاردِ زمانِ اجرا (`git cat-file -e` داخل step) نبودنش را با `::error::` می‌گیرد.
    exists = subprocess.run(
        ["git", "cat-file", "-e", f"{baseline}^{{commit}}"],
        cwd=REPO,
        capture_output=True,
        text=True,
        check=False,
    )
    if exists.returncode != 0:
        shallow = subprocess.run(
            ["git", "rev-parse", "--is-shallow-repository"],
            cwd=REPO,
            capture_output=True,
            text=True,
            check=False,
        ).stdout.strip()
        assert shallow == "true", (
            f"baseline {baseline} در یک checkout کامل نیست — گیتلکس تاریخچه را نمی‌بیند"
        )
