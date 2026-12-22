"""G46 — تاریخچه و درخت دو اسکن جدا با دو قاعدهٔ صریح، و baseline در همه‌جا یکی است.

دور ۲۶-الف چیزی را بست که **اجرا نمی‌شد** (یک خط ناقص در `.gitleaksignore`، step ۵
`skipped`). این گیت چیز دیگری را می‌سنجد: اسکنری که اجرا می‌شود ولی **قاعدهٔ غلط**
دارد. روی tip دور ۲۶-الف، `staging.yml` درست بود (`--log-opts="1fa5c36..HEAD"`) و
`ci.yml` کل ۷۷۳ کامیت را می‌گشت — دو منبعِ حقیقت با دو قاعده، و سبزیِ `ci.yml` شانسی
بود، نه طراحی‌شده. تصمیم مالک (CI-CVE-02) می‌گوید فقط کامیت‌های **بعد از** baseline
قرمز می‌شوند؛ پس هر اسکنِ تاریخچه در **هر** فایلِ workflow باید هم‌ان بازه باشد.

گیت هنگام نوشتن، **دو** اسکن تاریخچهٔ دیگر را هم پیدا کرد که نمی‌شناختم
(`gitleaks-fingerprints.yml` و `client-format-fix.yml`). آن دو ابزارِ `workflow_dispatch`
هستند و کارشان تولید fingerprint برای یافته‌های قدیمی است، پس **باید** کل تاریخچه را
ببینند. تفکیک درست «محدود/نامحدود» نیست، «قرمزکننده/گزارش‌دهنده» است:

قاعده: اسکنی که می‌تواند job را قرمز کند (وضعیت اسکنر را به exit می‌دهد) **باید** بازهٔ
baseline داشته باشد؛ اسکنی که هرگز وضعیت اسکنر را منتشر نمی‌کند ابزار گزارش است و
می‌تواند کل تاریخچه را ببیند. و هیچ‌کدام از این دو نمی‌تواند جای دیگری را بگیرد:

  1. هر اسکنِ **قرمزکننده** بازهٔ baseline دارد و baseline در همه‌جا **یکی** است. (M95، M96، M98)
  2. اسکنِ قرمزکننده در `ci.yml` و `staging.yml` **وجود دارد** — کسی نمی‌تواند با
     «گزارش‌کردنِ» همه‌چیز، گیت را بی‌صدا خاموش کند.
  3. اسکنِ نامحدود فقط اگر وضعیت اسکنر را منتشر نکند مجاز است (ابزار، نه گیت).
  4. `gitleaks dir` (درخت) هرگز مسدودکننده نیست: یافتهٔ درخت کامیت ندارد، پس fingerprint
     هم نمی‌تواند بگیردش — اگر قرمز کند هیچ راه خاموش‌کردنی ندارد. (M97)
"""

import re
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[4]
WORKFLOWS = ROOT / ".github" / "workflows"

BASELINE_ENV = "GITLEAKS_BASELINE_AT"
BASELINE_IN_RANGE = "${" + BASELINE_ENV + "}..HEAD"
BASELINE_VALUE = re.compile(BASELINE_ENV + r"""\s*:\s*["']?([0-9a-f]{7,40})""")
HISTORY_SCAN = re.compile(r"\bgitleaks\s+git\b")
# اسکنی که وضعیت خود را به exit می‌دهد، می‌تواند job را قرمز کند ⇒ «قرمزکننده».
GATING_EXIT = re.compile(r"""\bexit\s+["']?\$\{?(?:scan_status|HISTORY_STATUS|history_status)\b""")
REQUIRED_GATING_FILES = {"ci.yml", "staging.yml"}
TREE_SCAN = re.compile(r"\bgitleaks\s+dir\b")
TREE_EXIT = re.compile(r"""\bexit\s+["']?\$\{?(?:tree_status|TREE_STATUS)\b""")


def _scanning_workflows() -> list[Path]:
    """هر فایلی که واقعاً گیتلکس را صدا می‌زند — نه هر فایلی که اسمش را دارد."""
    found = []
    for path in sorted(WORKFLOWS.glob("*.yml")):
        text = path.read_text(encoding="utf-8")
        if HISTORY_SCAN.search(text) or TREE_SCAN.search(text):
            found.append(path)
    assert found, "هیچ workflow ای گیتلکس را اجرا نمی‌کند — اسکن بی‌صدا حذف شده است"
    return found


def _runs(path: Path) -> list[tuple[str, str, dict]]:
    """(نام job، متنِ run، env مؤثر) برای هر step یml."""
    document = yaml.safe_load(path.read_text(encoding="utf-8")) or {}
    shared = document.get("env") or {}
    out = []
    for job_name, job in (document.get("jobs") or {}).items():
        job_env = {**shared, **(job.get("env") or {})}
        for step in job.get("steps") or []:
            script = step.get("run")
            if isinstance(script, str):
                out.append((str(job_name), script, {**job_env, **(step.get("env") or {})}))
    return out


def _logical_commands(script: str) -> list[str]:
    """خطوطِ ادامه‌دار (`\\`) را یکی می‌کند تا یک دستورِ چندخطی از دست نرود."""
    joined, buffer = [], ""
    for line in script.splitlines():
        if line.rstrip().endswith("\\"):
            buffer += line.rstrip()[:-1] + " "
            continue
        joined.append(buffer + line)
        buffer = ""
    if buffer:
        joined.append(buffer)
    return joined


def _history_steps():
    """(path، job، script، bounded، gating) برای هر step ی که اسکن تاریخچه دارد."""
    out = []
    for path in _scanning_workflows():
        for job_name, script, _env in _runs(path):
            if not HISTORY_SCAN.search(script):
                continue
            bounded = any(
                "--log-opts" in command and BASELINE_IN_RANGE in command
                for command in _logical_commands(script)
                if HISTORY_SCAN.search(command)
            )
            out.append((path, job_name, script, bounded, bool(GATING_EXIT.search(script))))
    assert out, "هیچ اسکن تاریخچه‌ای در هیچ workflow ای نیست"
    return out


def test_every_gating_history_scan_uses_the_same_baseline() -> None:
    values = set()
    for path in _scanning_workflows():
        values |= set(BASELINE_VALUE.findall(path.read_text(encoding="utf-8")))
    assert len(values) == 1, (
        f"baseline چندگانه: {sorted(values)} — دو فایل با دو قاعده یعنی هر کدام "
        "سبزی/قرمزی دیگری را نفی می‌کند"
    )
    baseline = values.pop()
    for path, job_name, _script, _bounded, gating in _history_steps():
        if gating:
            assert BASELINE_VALUE.search(path.read_text(encoding="utf-8")), (
                f"{path.name}/{job_name}: اسکن قرمزکنندهٔ تاریخچه هست ولی {BASELINE_ENV} "
                "تعریف نشده ⇒ کل تاریخچه داوری می‌شود (نقض CI-CVE-02)"
            )
    import subprocess

    known = subprocess.run(
        ["git", "cat-file", "-e", f"{baseline}^{{commit}}"],
        cwd=ROOT,
        capture_output=True,
        check=False,
    )
    shallow = subprocess.run(
        ["git", "rev-parse", "--is-shallow-repository"],
        cwd=ROOT,
        capture_output=True,
        text=True,
        check=False,
    ).stdout.strip()
    assert known.returncode == 0 or shallow == "true", (
        f"baseline {baseline} در تاریخچه نیست و checkout هم shallow نیست ⇒ «bad revision»"
    )


def test_gating_history_scans_are_bounded_and_still_exist() -> None:
    offenders, gating_files = [], set()
    for path, job_name, _script, bounded, gating in _history_steps():
        if gating:
            gating_files.add(path.name)
            if not bounded:
                offenders.append(f"{path.name}/{job_name}")
    assert offenders == [], (
        "اسکن تاریخچه که می‌تواند قرمز کند، بدون بازهٔ baseline است (کل تاریخچه داوری "
        f"می‌شود): {offenders}"
    )
    missing = REQUIRED_GATING_FILES - gating_files
    assert not missing, (
        f"در {sorted(missing)} دیگر هیچ اسکن قرمزکننده‌ای روی تاریخچه نیست — "
        "«گزارش‌کردن» همه‌چیز، خاموش‌کردنِ گیت با اسم دیگر است"
    )


def test_unbounded_scans_may_only_report() -> None:
    offenders = []
    for path, job_name, script, bounded, gating in _history_steps():
        if bounded or gating:
            continue
        # ابزار گزارش: مجاز است، به شرطی که واقعاً نتواند job را قرمز کند.
        offenders.append(f"{path.name}/{job_name}") if GATING_EXIT.search(script) else None
    assert offenders == [], f"اسکن نامحدود که وضعیت را منتشر می‌کند: {offenders}"


def test_tree_scan_is_never_blocking() -> None:
    seen = 0
    for path in _scanning_workflows():
        for job_name, script, _env in _runs(path):
            if not TREE_SCAN.search(script):
                continue
            seen += 1
            assert not TREE_EXIT.search(script), (
                f"{path.name}/{job_name}: اسکن درخت با کدِ خروجِ خودش تمام می‌شود. "
                "یافتهٔ درخت کامیت ندارد ⇒ fingerprint نمی‌گیرد ⇒ هیچ راه خاموش‌کردنی "
                "ندارد؛ همان دام اسکن درخت بدون fingerprint"
            )
            tail = [line.strip() for line in script.splitlines() if line.strip()]
            last = tail[-1] if tail else "—"
            allowed = last.startswith("exit 0") or last.startswith('exit "$HISTORY_STATUS"')
            assert allowed, (
                f"{path.name}/{job_name}: آخرین دستور stepِ اسکن باید یا «exit 0» باشد "
                "(درخت فقط گزارش) یا فقط وضعیتِ اسکن تاریخچه را برگرداند؛ "
                f"الان: {last}"
            )
    assert seen, "اسکن درخت در هیچ workflow ای نیست — تصمیم «درخت فقط گزارش» حذف شده"
