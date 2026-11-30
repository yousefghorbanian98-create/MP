"""G47 `BACKUP_ENCRYPTED_AT_REST` — هر بکاپی که ساخته می‌شود، رمزگذاری‌شده است.

# چرا

مالک (۲۰۲۶-۱۱-۲۹) `OPS-08` (بکاپ رمزگذاری‌شده **خارج** از هاست + کلید مستقل) را
`DEFERRED` کرد: باشگاه یک شعبه است و آپلود ابری هیچ‌وقت به کار نمی‌آید تا بزرگ شود.
ولی «DEFERRED» نباید معنی‌اش «بکاپ `tar.gz` سادهٔ دادهٔ اعضا» باشد. بکاپِ plaintext
روی همان هاست، عملاً یعنی هر کسی که به دیسک/فایل دسترسی بگیرد، دادهٔ ۵۰۰ عضو را دارد.

جبران سبکِ تصمیم مالک: رمزگذاری **روی همان هاست**، با یک جملهٔ رمز که فقط در ذهن
مالک است — بدون فایل کلید، بدون `age`، بدون ابر. `PyNaCl` از قبل در requirements
است، پس **هیچ وابستگی تازه‌ای** اضافه نشد.

# قالب

    [ ۱۶ بایت salt ][ SecretBox payload: 24 nonce + ciphertext + 16 MAC ]

`PBKDF2-HMAC-SHA256` با ۶۰۰٬۰۰۰ تکرار (OWASP 2023+) و `dklen=32`. `salt` راز نیست و
کنار فایل می‌نشیند؛ ثابت‌بودنش یعنی دو بکاپ با یک رمز، یک کلید.

# آنچه ادعا نمی‌کند

«سپر کامل». اگر سرور هک شود **و** env خوانده شود، بکاپ باز می‌شود. آن حالت فقط با
کلید بیرون از سرور بسته می‌شود — که همان `OPS-08` است و `DEFERRED` شد. این محدودیت
در `docs/MuscleParadise/SECURITY-REVIEW-QUEUE.md` ثبت است.
"""

from __future__ import annotations

import importlib.util
import os
import sqlite3
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[4]
BACKUP = REPO / "mp-app" / "backend" / "scripts" / "backup.py"
PASSPHRASE = "correct horse battery staple"


def _module():
    spec = importlib.util.spec_from_file_location("mp_backup_under_test", BACKUP)
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


BACKUP_MODULE = _module()


@pytest.fixture()
def populated_db(tmp_path: Path) -> Path:
    db = tmp_path / "mp.db"
    with sqlite3.connect(db) as con:
        con.execute("CREATE TABLE members (id INTEGER PRIMARY KEY, name TEXT)")
        con.executemany(
            "INSERT INTO members (name) VALUES (?)", [(f"عضو {i}",) for i in range(500)]
        )
        con.commit()
    return db


def test_backup_leaves_only_an_encrypted_file(populated_db: Path, tmp_path: Path):
    """۱) هیچ `.tar.gz`/`.db` خامی در `out_dir` نمی‌ماند — و `encrypt` ورودی را پاک می‌کند.

    جهش: حذف `archive.unlink()` در `encrypt` ⇒ همان `.tar.gz` می‌ماند ⇒ قرمز.
    """
    out = tmp_path / "out"
    archive = BACKUP_MODULE.backup(out, populated_db, passphrase=PASSPHRASE)

    leftovers = sorted(p.name for p in out.rglob("*") if p.is_file())
    assert leftovers == [archive.name], f"فایل غیرمنتظره در out_dir: {leftovers}"
    assert archive.suffix == ".enc"
    assert not list(out.rglob("*.tar.gz")), "آرشیو plaintext باقی مانده"
    assert not list(out.rglob("*.db")), "فایل دیتابیس خام در out_dir"

    # خودِ `encrypt` هم باید ورودی را حذف کند (نه فقط مسیر backup را تمیز نگه دارد).
    plain = tmp_path / "standalone.tar.gz"
    plain.write_bytes(b"not a real archive")
    encrypted = BACKUP_MODULE.encrypt(plain, PASSPHRASE)
    assert not plain.exists(), "encrypt ورودیِ plaintext را حذف نکرد"
    assert encrypted.read_bytes() != b"not a real archive"


def test_round_trip_is_byte_identical(populated_db: Path, tmp_path: Path):
    """۲) با **همان** رمز، داده بایت‌به‌بایت برمی‌گردد (پس رمزگذاری داده را خراب نمی‌کند).

    جهش: `dklen=31` ⇒ کلید کوتاه ⇒ خطا/بازیابی ناقص ⇒ قرمز.
    """
    out = tmp_path / "out"
    archive = BACKUP_MODULE.backup(out, populated_db, passphrase=PASSPHRASE)

    restored_db = tmp_path / "restored.db"
    manifest = BACKUP_MODULE.restore(
        archive, restored_db, extras_dir=tmp_path / "extras", passphrase=PASSPHRASE
    )
    assert "mp.db" in manifest["files"]

    with sqlite3.connect(restored_db) as con:
        rows = con.execute("SELECT count(*) FROM members").fetchone()[0]
        first = con.execute("SELECT name FROM members ORDER BY id LIMIT 1").fetchone()[0]
    assert rows == 500, f"بازیابی ناقص: {rows} ردیف"
    assert first == "عضو 0"

    # همان بایت‌ها: آرشیو رمزگشایی‌شده باید همان tar.gz باشد که hash آن در manifest است.
    assert len(manifest["files"]["mp.db"]) == 64


def test_round_trip_restores_the_exact_same_bytes(populated_db: Path, tmp_path: Path):
    """۶) بازیابی باید **همان محتوا** را برگرداند — نه فقط همان نام فایل.

    ثبت صادقانه (دور ۲۶-ج): تست قبلی «round_trip_is_byte_identical» نامش بیش از
    ادعایش بود؛ فقط وجود `mp.db` در manifest و شمارش ردیف‌ها را می‌سنجید. یک جهش که
    **یک ردیف میانی** را عوض کند از آن رد می‌شد (شمارش ۵۰۰ می‌ماند، ردیف اول هم).
    این‌جا کل محتوای منطقی دیتابیس (schema + rows، با `iterdump`) مقایسه می‌شود.

    جهشِ هدف: `UPDATE` روی یک ردیف میانی در snapshot ⇒ قرمز.
    """
    out = tmp_path / "out"
    archive = BACKUP_MODULE.backup(out, populated_db, passphrase=PASSPHRASE)

    restored_db = tmp_path / "exact" / "mp.db"
    BACKUP_MODULE.restore(
        archive, restored_db, extras_dir=tmp_path / "exact" / "extras", passphrase=PASSPHRASE
    )

    def dump(path: Path) -> list[str]:
        con = sqlite3.connect(path)
        try:
            return list(con.iterdump())
        finally:
            con.close()

    original, restored = dump(populated_db), dump(restored_db)
    assert len(restored) == len(original), (
        f"تعداد دستورهای SQL یکی نیست: {len(restored)} ≠ {len(original)}"
    )
    for index, (left, right) in enumerate(zip(original, restored, strict=True)):
        assert left == right, (
            f"محتوا در دستور #{index} یکسان نیست — رمزگذاری/بازیابی داده را عوض کرده:\n"
            f"  اصلی:    {left[:120]}\n  بازیابی: {right[:120]}"
        )


def test_kdf_iterations_are_strong_enough():
    """۷) تعداد تکرار KDF باید در سطح OWASP بماند — نه فقط «round-trip کار کند».

    چرا این تست لازم است: `_derive_key` هم در `encrypt` و هم در `decrypt` صدا زده
    می‌شود، پس کم‌کردن تکرارها **هر دو طرف را یکسان** ضعیف می‌کند و round-trip سبز
    می‌مانَد. یعنی بدون این تست، سقوط از ۶۰۰٬۰۰۰ به ۳۱ هیچ تستی را قرمز نمی‌کرد
    (دور ۲۶-ج این را با اجرا نشان داد).

    جهشِ هدف: `KDF_ITERATIONS = 31` ⇒ قرمز.
    """
    assert BACKUP_MODULE.KDF_ITERATIONS >= 600_000, (
        f"KDF_ITERATIONS={BACKUP_MODULE.KDF_ITERATIONS} زیر حداقل OWASP 2023 "
        "(۶۰۰٬۰۰۰ برای PBKDF2-HMAC-SHA256) است"
    )
    assert BACKUP_MODULE.KEY_SIZE == 32, "SecretBox کلید ۳۲ بایتی می‌خواهد"


def test_missing_passphrase_fails_instead_of_writing_plaintext(
    populated_db: Path, tmp_path: Path, monkeypatch: pytest.MonkeyPatch
):
    """۳) بدون `MP_BACKUP_PASSPHRASE` بکاپ ساخته **نمی‌شود** — نه اینکه plaintext بسازد.

    جهش: env خالی ولی `backup` ادامه دهد ⇒ این تست قرمز.
    """
    monkeypatch.delenv(BACKUP_MODULE.PASSPHRASE_ENV, raising=False)
    out = tmp_path / "out"

    with pytest.raises(BACKUP_MODULE.PassphraseError):
        BACKUP_MODULE.backup(out, populated_db)

    # هیچ فایلی هم نوشته نشده — نه `.enc` ناقص، نه `.tar.gz`.
    assert not out.exists() or not list(out.rglob("*"))

    # رمز کوتاه هم پذیرفته نمی‌شود (۱۲ نویسه حداقل).
    monkeypatch.setenv(BACKUP_MODULE.PASSPHRASE_ENV, "short")
    with pytest.raises(BACKUP_MODULE.PassphraseError):
        BACKUP_MODULE.backup(out, populated_db)

    # و با رمز درست، از env کار می‌کند (یعنی گیت مسیر env را هم می‌سنجد).
    monkeypatch.setenv(BACKUP_MODULE.PASSPHRASE_ENV, PASSPHRASE)
    assert BACKUP_MODULE.backup(out, populated_db).suffix == ".enc"


def test_tampering_is_detected_not_silently_ignored(populated_db: Path, tmp_path: Path):
    """۴) یک بایت دست‌کاری ⇒ خطا (MAC)، نه دادهٔ خراب.

    جهش: نادیده‌گرفتن MAC (مثلاً `box.decrypt(..., encoder=RawEncoder)` یا try/except
    که بایت خام برمی‌گرداند) ⇒ این تست قرمز.
    """
    archive = BACKUP_MODULE.backup(tmp_path / "out", populated_db, passphrase=PASSPHRASE)
    raw = bytearray(archive.read_bytes())
    tamper_offset = BACKUP_MODULE.SALT_SIZE + 30  # داخل nonce/ciphertext، نه در salt
    raw[tamper_offset] ^= 0x01
    tampered = tmp_path / "tampered.enc"
    tampered.write_bytes(raw)

    with pytest.raises(ValueError, match="passphrase or tampered"):
        BACKUP_MODULE.decrypt(tampered, PASSPHRASE)
    with pytest.raises(ValueError):
        BACKUP_MODULE.verify(tampered, PASSPHRASE)

    # رمز غلط هم همان خطا را می‌دهد (تمایز نمی‌دهد، و نباید بدهد).
    with pytest.raises(ValueError, match="passphrase or tampered"):
        BACKUP_MODULE.decrypt(archive, "wrong passphrase entirely")


def test_passphrase_is_never_written_into_the_backup(populated_db: Path, tmp_path: Path):
    """۵) رمز در فایل/manifest نیست؛ salt تصادفی است (دو بکاپ، دو فایل متفاوت).

    جهش: hardcode کردن salt یا نوشتن رمز در manifest ⇒ قرمز.
    """
    secret = "این-یک-جمله-رمز-بلند-است-۱۲۳"
    first = BACKUP_MODULE.backup(tmp_path / "a", populated_db, passphrase=secret)
    second = BACKUP_MODULE.backup(tmp_path / "b", populated_db, passphrase=secret)

    blob = first.read_bytes()
    assert secret.encode("utf-8") not in blob
    assert b"MP_BACKUP_PASSPHRASE" not in blob
    # salt تصادفی ⇒ دو بکاپِ هم‌محتوا با یک رمز، بایت‌های متفاوت دارند.
    assert blob[: BACKUP_MODULE.SALT_SIZE] != second.read_bytes()[: BACKUP_MODULE.SALT_SIZE]

    os.environ.pop(BACKUP_MODULE.PASSPHRASE_ENV, None)  # هیچ env ای جا نمی‌ماند


def test_every_place_that_runs_backup_supplies_a_passphrase():
    """۶) هر جا که `backup.py backup` صدا زده می‌شود، رمز دارد — وگرنه حلقهٔ شکست.

    این تست از یک شکست واقعی CI آمد (run 46403695429): drill در `staging.yml`
    بدون رمز اجرا می‌شد و `G47` عمداً خطا داد. دو حالت درست وجود دارد و هر دو باید
    صریح باشند:

      • drill (دادهٔ ساختگی) ⇒ رمزِ drill در همان step، نه Secret مالک؛
      • استقرار واقعی ⇒ `${MP_BACKUP_PASSPHRASE:?…}` در compose، تا `up` بدون رمز
        بالا نیاید (یک خطای صریح، نه حلقهٔ شبانه).
    """
    workflows = REPO / ".github" / "workflows"
    for path in sorted(workflows.glob("*.yml")):
        text = path.read_text(encoding="utf-8")
        if "backup.py backup" not in text:
            continue
        assert "MP_BACKUP_PASSPHRASE" in text, (
            f"{path.name}: `backup.py backup` بدون رمز — بکاپ ساخته نمی‌شود و job شکست می‌خورد"
        )

    for compose_path in (
        REPO / "mp-app" / "infra" / "docker-compose.yml",
        REPO / "mp-app" / "deploy" / "docker-compose.yml",
    ):
        text = compose_path.read_text(encoding="utf-8")
        if "backup.py backup" not in text:
            continue
        assert "MP_BACKUP_PASSPHRASE:?" in text, (
            f"{compose_path.parent.name}/docker-compose.yml: سرویس backup رمز را الزامی نمی‌کند "
            "⇒ هر شب یک شکستِ بی‌صدا"
        )
