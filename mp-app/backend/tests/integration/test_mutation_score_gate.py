"""G49 `MUTATION_SCORE_READER_IS_HONEST` — ابزارِ سنجش هم باید سنجیده شود.

# چرا این گیت

در ۲۶ دور، ۲۸۳ فایل تست و ۹۴۴ تابع ساخته شد و **هیچ‌کس یک بار نسنجید که این
تست‌ها چیزی را قرمز می‌کنند یا نه**. اولین اندازه‌گیری (mutmut روی ۴ فایل) عدد
۲۰۵ کشته از ۴۱۰ داد — یعنی نیمی از تست‌ها واقعاً کار می‌کنند.

اما **خودِ اندازه‌گیری اول غلط بود**: عدد از خروجی متنی `mutmut results` خوانده شد
و «۰ کشته از ۳۲۰» گزارش کرد، در حالی که واقعیت ۲۰۵ از ۴۱۰ بود. یعنی ابزاری که
عدد می‌دهد، عدد را غلط می‌خواند — ششمین چهرهٔ «ابزاری که خودش را پنهان می‌کند»،
این بار **در خودِ ابزار سنجش**.

این گیت سه چیز را قفل می‌کند:

  ۱. عدد از **`sqlite3`** روی `.mutmut-cache` خوانده می‌شود، نه از خروجی متنی
     (هیچ `subprocess`/`os.system`/`mutmut results` در مسیر خواندن نیست).
  ۲. `untested` در مخرج **نمی‌آید**: جهشی که هرگز اجرا نشده، نه کشته است نه زنده.
     اگر بیاید، نمره با طول‌شدن اجرا مصنوعی پایین می‌آید و عدد بی‌معنی می‌شود.
  ۳. آستانه واقعاً `exit 1` می‌دهد — آستانه‌ای که فقط لاگ می‌کند، تزئین است.

# چه چیزی را ادعا نمی‌کند

این گیت **نمرهٔ خود پروژه** را نمی‌سنجد (آن کار شبانه است)؛ فقط می‌سنجد که عدد
درست خوانده و درست داوری می‌شود. آستانه ۶۰٪ هم عمداً تجویزی نیست: `return None`
جهش‌پذیر نیست و ۱۰۰٪ یعنی تقلب (حذف جهش‌ها) — ولی افت باید دیده شود.
"""

from __future__ import annotations

import importlib.util
import sqlite3
import subprocess
import sys
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[4]
SCRIPT = REPO / "scripts" / "mutation_score.py"


def _module():
    assert SCRIPT.is_file(), "scripts/mutation_score.py وجود ندارد"
    spec = importlib.util.spec_from_file_location("mutation_score_under_test", SCRIPT)
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def _fake_cache(tmp_path: Path, killed: int, survived: int, untested: int = 5) -> Path:
    """همان schemaی که mutmut 2.5.x می‌نویسد: جدول `Mutant` با ستون `status`."""
    tmp_path.mkdir(parents=True, exist_ok=True)
    cache = tmp_path / ".mutmut-cache"
    con = sqlite3.connect(cache)
    try:
        con.execute("CREATE TABLE Mutant (id INTEGER PRIMARY KEY, status TEXT)")
        con.executemany(
            "INSERT INTO Mutant (status) VALUES (?)",
            [("ok_killed",)] * killed + [("bad_survived",)] * survived + [("untested",)] * untested,
        )
        con.commit()
    finally:
        con.close()
    return cache


def test_score_counts_only_tested_mutants(tmp_path: Path) -> None:
    """جهش: `untested` به مخرج اضافه شود ⇒ قرمز (نمره مصنوعی پایین می‌آید)."""
    module = _module()
    cache = _fake_cache(tmp_path, killed=70, survived=30, untested=5)

    killed, survived, percent = module.score(cache)

    assert (killed, survived, percent) == (70, 30, 70), (
        "untested نباید در مخرج بیاید؛ ۷۰ از (۷۰+۳۰) = ۷۰٪"
    )


def test_reader_reads_sqlite_directly_not_mutmut_text() -> None:
    """قاعده: عدد از دیتابیس، نه از خروجی متنی.

    جهش: خواندن از `mutmut results` (یا هر فرمان بیرونی) ⇒ قرمز.
    """
    text = SCRIPT.read_text(encoding="utf-8")
    assert "sqlite3" in text, "خواندن باید مستقیم از SQLite باشد"
    for forbidden in ("subprocess", "os.system", "os.popen", "check_output", "Popen"):
        assert forbidden not in text, (
            f"مسیر خواندن نباید فرمان بیرونی اجرا کند ({forbidden}) — "
            "خروجی متنی mutmut بین نسخه‌ها/اجراها قابل‌اعتماد نیست"
        )
    assert "Mutant" in text, "جدول Mutant باید صریح خوانده شود"


def test_floor_fails_below_threshold(tmp_path: Path) -> None:
    """جهش: `FLOOR_PERCENT = 60` → `0` ⇒ قرمز (آستانه‌ای که هرگز رد نمی‌کند تزئین است)."""
    cache = _fake_cache(tmp_path, killed=50, survived=50)
    result = subprocess.run(
        [sys.executable, str(SCRIPT), "--cache", str(cache)],
        capture_output=True,
        text=True,
        check=False,
    )
    assert result.returncode == 1, f"۵۰٪ باید زیر آستانهٔ ۶۰٪ رد شود: {result.stdout}"
    assert "50%" in result.stdout


def test_floor_passes_above_threshold(tmp_path: Path) -> None:
    cache = _fake_cache(tmp_path, killed=70, survived=30)
    result = subprocess.run(
        [sys.executable, str(SCRIPT), "--cache", str(cache)],
        capture_output=True,
        text=True,
        check=False,
    )
    assert result.returncode == 0, result.stdout + result.stderr
    assert "PASS" in result.stdout


def test_reader_fails_loudly_without_a_cache(tmp_path: Path) -> None:
    """نبودِ cache نباید «۰٪» یا «سبز» شود — باید خطای صریح باشد."""
    result = subprocess.run(
        [sys.executable, str(SCRIPT), "--cache", str(tmp_path / "missing")],
        capture_output=True,
        text=True,
        check=False,
    )
    assert result.returncode != 0
    assert "cache" in (result.stdout + result.stderr).lower()

    # و cacheی که فقط untested دارد نباید تقسیم‌برصفر بدهد.
    empty = _fake_cache(tmp_path / "only-untested", killed=0, survived=0, untested=7)
    module = _module()
    with pytest.raises(SystemExit):
        module.score(empty)
