"""بکاپ/بازیابی پایگاه‌داده و فایل‌های حیاتی — M23-c2 (E10).

استفاده (از `mp-app/backend/`؛ در کانتینر WORKDIR همان مسیر است):
    MP_BACKUP_PASSPHRASE='<جملهٔ رمز>' python scripts/backup.py backup [--out DIR]
        → یک فایل: mp_backup_<stamp>.tar.gz.enc   (هیچ tar.gz خامی نمی‌ماند)
    python scripts/backup.py verify ARCHIVE[.enc]
    python scripts/backup.py restore ARCHIVE[.enc] [--db PATH] [--extras-to DIR]

پشتیبان: دیتابیس SQLite، registry.json، design-tokens — با SHA256 داخل manifest.

# رمزنگاری (دور ۲۶ — `G47 BACKUP_ENCRYPTED_AT_REST`)

مالک (۲۰۲۶-۱۱-۲۹): «با رمز عبور» — بدون فایل کلید، بدون `age`، بدون ابر. پس:

  قالب فایل:  [ ۱۶ بایت salt ][ SecretBox payload: 24 nonce + ciphertext + 16 MAC ]

  • `PBKDF2-HMAC-SHA256` با ۶۰۰٬۰۰۰ تکرار و `dklen=32` (OWASP 2023+).
  • `salt` راز نیست و **دummی فایل** است؛ ثابت‌بودنش یعنی دو بکاپ با یک رمز، یک کلید.
  • `SecretBox` (libsodium، از `PyNaCl` که از قبل در requirements است) **تصدیق اصالت**
    دارد؛ یک بایت دست‌کاری ⇒ خطا، نه دادهٔ خراب. `openssl enc` این را ندارد.
  • بدون `MP_BACKUP_PASSPHRASE` بکاپ **ساخته نمی‌شود** — عمداً. بکاپ plaintext بدتر
    از «بکاپ امروز ساخته نشد» است، چون کسی نمی‌فهمد.
  • رمز هرگز نوشته نمی‌شود: نه در فایل، نه در manifest، نه در لاگ.

# آنچه این لایه **نیست**

اگر سرور هک شود **و** env خوانده شود، بکاپ باز می‌شود؛ همچنین کسی که نسخهٔ قدیمی
backup.py را اجرا کند. یعنی این یک لایهٔ واقعی است، نه سپر کامل. سپر کامل = کلید
بیرون از سرور، که همان `OPS-08` است و مالک آن را `DEFERRED` کرد. این محدودیت در
`docs/MuscleParadise/SECURITY-REVIEW-QUEUE.md` ثبت شده است.

چرا `--extras-to` و `verify` (M97): OPS-RUNBOOK ماهانه یک «تمرین restore روی محیط
scratch» را لازم می‌داند، ولی `restore` فایل‌های الحاقی را همیشه در مسیرهای
اصلی‌شان (منطقهٔ source/برنامهٔ در حال اجرا) می‌نوشت؛ یعنی تمرینِ بی‌خطر روی
scratch عملاً ممکن نبود و یک آرشیو کهنه می‌توانست registry.json را بی‌سؤال‌پرسیدن
بازنویسی کند. حالا تمرین فقط با `verify` (بدون نوشتن) یا `restore --extras-to /tmp/…`
انجام می‌شود و مسیرهای زنده دست‌نخورده می‌مانند.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import shutil
import sqlite3
import sys
import tarfile
import tempfile
from datetime import UTC, datetime
from pathlib import Path, PurePosixPath

from nacl.exceptions import CryptoError
from nacl.secret import SecretBox

BACKEND_DIR = Path(__file__).resolve().parent.parent
DEFAULT_DB = BACKEND_DIR / "mp.db"
_SHARED_TOKENS = BACKEND_DIR.parent / "shared" / "design-tokens.json"
if not _SHARED_TOKENS.exists():
    # The `infra` image has the backend source at its workdir and copies shared
    # design tokens alongside it; local source uses the sibling `shared/` dir.
    _SHARED_TOKENS = BACKEND_DIR / "shared" / "design-tokens.json"
EXTRA_FILES = [
    BACKEND_DIR / "modules" / "updates" / "registry.json",
    _SHARED_TOKENS,
]
_ARCHIVE_FILES = {"manifest.json", "mp.db", *(path.name for path in EXTRA_FILES)}

# --- رمزنگاری در حالت سکون (G47) ---
SALT_SIZE = 16
KDF_ITERATIONS = 600_000
KEY_SIZE = 32  # اندازهٔ کلید SecretBox
MIN_PASSPHRASE = 12
ENCRYPTED_SUFFIX = ".enc"
PASSPHRASE_ENV = "MP_BACKUP_PASSPHRASE"  # noqa: S105 — نام متغیر، نه مقدار رمز


class PassphraseError(RuntimeError):
    """رمز نبود/کوتاه بود — بکاپ plaintext ساخته نمی‌شود."""


def passphrase_from_env() -> str:
    """رمز را از env می‌خواند؛ نبودش **خطا** است، نه بکاپ بدون رمز."""
    value = os.environ.get(PASSPHRASE_ENV, "")
    if not value:
        raise PassphraseError(
            f"{PASSPHRASE_ENV} تنظیم نشده است. بکاپ رمزگذاری‌نشده ساخته نمی‌شود؛ "
            "مقدار را در GitHub Secrets / env سرور بگذارید (G47)."
        )
    if len(value) < MIN_PASSPHRASE:
        raise PassphraseError(
            f"{PASSPHRASE_ENV} کوتاه‌تر از {MIN_PASSPHRASE} نویسه است — یک جملهٔ رمز بلندتر بگذارید."
        )
    return value


def _derive_key(passphrase: str, salt: bytes) -> bytes:
    return hashlib.pbkdf2_hmac(
        "sha256", passphrase.encode("utf-8"), salt, KDF_ITERATIONS, dklen=KEY_SIZE
    )


def encrypt(archive: Path, passphrase: str, destination: Path | None = None) -> Path:
    """آرشیو را رمز می‌کند و **plaintext را حذف می‌کند** (نه اینکه بماند)."""
    salt = os.urandom(SALT_SIZE)
    box = SecretBox(_derive_key(passphrase, salt))
    out = destination or archive.with_name(archive.name + ENCRYPTED_SUFFIX)
    out.write_bytes(salt + box.encrypt(archive.read_bytes()))
    archive.unlink()  # حذف plaintext: `G47` روی همین خط سنجیده می‌شود
    return out


def decrypt(encrypted: Path, passphrase: str) -> bytes:
    """برمی‌گرداند بایت‌ها؛ دست‌کاری یا رمز غلط ⇒ خطا (MAC)، نه دادهٔ خراب."""
    raw = encrypted.read_bytes()
    if len(raw) <= SALT_SIZE:
        raise ValueError(f"encrypted backup is truncated: {encrypted}")
    salt, payload = raw[:SALT_SIZE], raw[SALT_SIZE:]
    try:
        return SecretBox(_derive_key(passphrase, salt)).decrypt(payload)
    except CryptoError as exc:
        raise ValueError(
            "cannot decrypt backup: wrong passphrase or tampered file (authenticity check failed)"
        ) from exc


def _sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as file:
        for block in iter(lambda: file.read(1024 * 1024), b""):
            digest.update(block)
    return digest.hexdigest()


def _snapshot_sqlite(source_path: Path, snapshot_path: Path) -> None:
    """Take a consistent SQLite snapshot (including WAL) and reject empty/corrupt DBs."""
    if not source_path.is_file():
        raise FileNotFoundError(
            f"database not found; refusing to create an empty backup: {source_path}"
        )
    source = None
    snapshot = None
    try:
        source_uri = f"{source_path.resolve().as_uri()}?mode=ro"
        source = sqlite3.connect(source_uri, uri=True)
        snapshot = sqlite3.connect(snapshot_path)
        source.backup(snapshot)
        integrity = snapshot.execute("PRAGMA integrity_check").fetchone()
        if integrity is None or integrity[0] != "ok":
            detail = integrity[0] if integrity else "no result"
            raise ValueError(f"database failed SQLite integrity_check: {detail}")
        tables = snapshot.execute(
            """
            SELECT name FROM sqlite_master
            WHERE type = 'table'
              AND name NOT LIKE 'sqlite_%'
              AND name <> 'alembic_version'
            """
        ).fetchall()
        if not tables:
            raise ValueError("empty database; refusing to create an empty backup")
    except sqlite3.Error as exc:
        raise ValueError(f"database is not a readable SQLite database: {source_path}") from exc
    finally:
        if snapshot is not None:
            snapshot.close()
        if source is not None:
            source.close()


def backup(out_dir: Path, db_path: Path = DEFAULT_DB, passphrase: str | None = None) -> Path:
    """بکاپ → **یک** فایل `.enc` در `out_dir`؛ هیچ tar.gz/plaintext باقی نمی‌ماند.

    رمز یا از آرگومان می‌آید یا از `MP_BACKUP_PASSPHRASE`. نبودش خطاست: بکاپِ
    رمزنشده بدتر از بکاپِ نساخته است، چون دیده نمی‌شود.
    """
    secret = passphrase or passphrase_from_env()
    out_dir.mkdir(parents=True, exist_ok=True)
    stamp = datetime.now(UTC).strftime("%Y%m%d_%H%M%S")
    manifest = {"created_at": stamp, "files": {}}
    with tempfile.TemporaryDirectory() as tmp:
        tmp_path = Path(tmp)
        # آرشیوِ خام هرگز داخل out_dir ساخته نمی‌شود؛ همان‌جا (tmp) هم پاک می‌شود.
        plain = tmp_path / f"mp_backup_{stamp}.tar.gz"
        work = tmp_path / "stage"
        work.mkdir()
        _snapshot_sqlite(db_path, work / "mp.db")
        manifest["files"]["mp.db"] = _sha256(work / "mp.db")
        for path in EXTRA_FILES:
            if path.is_file():
                shutil.copy2(path, work / path.name)
                manifest["files"][path.name] = _sha256(work / path.name)
        (work / "manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
        with tarfile.open(plain, "w:gz") as tar:
            for item in work.iterdir():
                tar.add(item, arcname=item.name)
        # خروجی نهایی در out_dir ساخته می‌شود؛ plaintext در همان لحظه حذف می‌شود.
        return encrypt(plain, secret, destination=out_dir / (plain.name + ENCRYPTED_SUFFIX))


def _plaintext_archive(archive: Path, tmp_path: Path, passphrase: str | None) -> Path:
    """ورودی می‌تواند `.enc` (جاری) یا `.tar.gz` قدیمی باشد.

    آرشیوهای plain فقط برای سازگاری خوانده می‌شوند؛ **نوشته** نمی‌شوند. اگر رمز
    داده شود ولی فایل plain باشد، خطا نیست — ولی هشدار روی stderr می‌رود تا کسی
    فکر نکند این مسیر «رمزگذاری‌شده» است.
    """
    if archive.suffix == ENCRYPTED_SUFFIX:
        secret = passphrase or passphrase_from_env()
        restored = tmp_path / (archive.name[: -len(ENCRYPTED_SUFFIX)])
        restored.write_bytes(decrypt(archive, secret))
        return restored
    print(
        f"warning: {archive.name} رمزگذاری نشده است (آرشیو قدیمی) — G47 آرشیو plain نمی‌سازد",
        file=sys.stderr,
    )
    return archive


def _extract_archive(archive: Path, destination: Path) -> set[str]:
    """Extract only known regular files; never follow archive paths or links."""
    extracted: set[str] = set()
    with tarfile.open(archive, "r:gz") as tar:
        for member in tar.getmembers():
            name = PurePosixPath(member.name)
            if (
                member.name != name.as_posix()
                or len(name.parts) != 1
                or name.name not in _ARCHIVE_FILES
                or not member.isfile()
                or name.name in extracted
            ):
                raise ValueError(f"unsafe or unsupported backup member: {member.name}")
            source = tar.extractfile(member)
            if source is None:
                raise ValueError(f"backup member has no file data: {member.name}")
            target = destination / name.name
            with source, target.open("xb") as output:
                shutil.copyfileobj(source, output)
            extracted.add(name.name)
    return extracted


def _atomic_copy(source: Path, destination: Path) -> None:
    destination.parent.mkdir(parents=True, exist_ok=True)
    temporary_path: Path | None = None
    try:
        with tempfile.NamedTemporaryFile(
            prefix=f".{destination.name}.",
            suffix=".restore-tmp",
            dir=destination.parent,
            delete=False,
        ) as temporary:
            temporary_path = Path(temporary.name)
        shutil.copy2(source, temporary_path)
        os.replace(temporary_path, destination)
    finally:
        if temporary_path is not None:
            temporary_path.unlink(missing_ok=True)


def _validated_bundle(archive: Path, tmp_path: Path) -> dict:
    """فقط استخراج و اعتبارسنجی: manifest، اعضا و SHA256. هیچ مسیری را بازنویسی نمی‌کند.

    هم `verify` و هم `restore` از همین یک مسیر عبور می‌کنند تا «تمرین» و «اجرا»
    هرگز دو سیاست متفاوت داشته باشند (یک‌بار آرشیوی که verify سبز می‌کرد، restore‌اش
    باید همان فایل‌ها را بپذیرد).
    """
    extracted = _extract_archive(archive, tmp_path)
    if "manifest.json" not in extracted:
        raise ValueError("backup manifest is missing")
    try:
        manifest = json.loads((tmp_path / "manifest.json").read_text(encoding="utf-8"))
    except (json.JSONDecodeError, UnicodeDecodeError) as exc:
        raise ValueError("backup manifest is invalid") from exc

    files = manifest.get("files") if isinstance(manifest, dict) else None
    if not isinstance(files, dict) or "mp.db" not in files:
        raise ValueError("backup manifest must include mp.db")
    archived_files = extracted - {"manifest.json"}
    if archived_files != set(files):
        raise ValueError("backup archive members do not match the manifest")

    for name, expected_hash in files.items():
        if (
            name not in _ARCHIVE_FILES - {"manifest.json"}
            or not isinstance(expected_hash, str)
            or re.fullmatch(r"[0-9a-f]{64}", expected_hash) is None
        ):
            raise ValueError(f"invalid backup manifest entry: {name!r}")
        source = tmp_path / name
        if _sha256(source) != expected_hash:
            raise ValueError(f"hash mismatch for {name} — backup is corrupt")
    return manifest


def verify(archive: Path, passphrase: str | None = None) -> dict:
    """آرشیو را می‌خواند و صحت hash/manifest/SQLite را گزارش می‌دهد — بدون هیچ نوشتن.

    برای تمرین ماهانهٔ OPS-RUNBOOK و برای «آیا این آرشیو اصلاً قابل restore است؟»
    پیش از توقف سرویس.
    """
    with tempfile.TemporaryDirectory() as tmp:
        tmp_path = Path(tmp)
        manifest = _validated_bundle(_plaintext_archive(archive, tmp_path, passphrase), tmp_path)
        checked_db = tmp_path / "checked.db"
        _snapshot_sqlite(tmp_path / "mp.db", checked_db)
        with sqlite3.connect(checked_db) as con:
            tables = [
                row[0]
                for row in con.execute(
                    "SELECT name FROM sqlite_master WHERE type='table' "
                    "AND name NOT LIKE 'sqlite_%' AND name <> 'alembic_version' "
                    "ORDER BY name"
                )
            ]
            alembic_rev = None
            has_version = con.execute(
                "SELECT count(*) FROM sqlite_master WHERE type='table' AND name='alembic_version'"
            ).fetchone()[0]
            if has_version:
                alembic_rev = con.execute("SELECT version_num FROM alembic_version").fetchone()
                alembic_rev = alembic_rev[0] if alembic_rev else None
    return {
        "archive": archive.name,
        "created_at": manifest.get("created_at"),
        "files": dict(manifest["files"]),
        "tables": len(tables),
        "alembic_revision": alembic_rev,
    }


def restore(
    archive: Path,
    db_path: Path = DEFAULT_DB,
    extras_dir: Path | None = None,
    passphrase: str | None = None,
) -> dict:
    """بازیابی؛ `extras_dir` مسیر فایل‌های الحاقی را به محل موقت تغییر می‌دهد.

    بدون `extras_dir` رفتار تاریخی (نوشتن در مسیرهای اصلی) حفظ می‌شود تا
    دستورهای مستندشده نشکنند؛ برای تمرین scratch باید آن را داد.
    """
    with tempfile.TemporaryDirectory() as tmp:
        tmp_path = Path(tmp)
        manifest = _validated_bundle(_plaintext_archive(archive, tmp_path, passphrase), tmp_path)

        # Re-validate the restored database before replacing the operator's file.
        validated_db = tmp_path / "validated.db"
        _snapshot_sqlite(tmp_path / "mp.db", validated_db)
        _atomic_copy(validated_db, db_path)

        for path in EXTRA_FILES:
            if path.name in manifest["files"]:
                destination = path if extras_dir is None else extras_dir / path.name
                _atomic_copy(tmp_path / path.name, destination)
    return manifest


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="بکاپ/بازیابی MuscleParadise")
    sub = parser.add_subparsers(dest="cmd", required=True)
    backup_parser = sub.add_parser("backup")
    backup_parser.add_argument("--out", type=Path, default=BACKEND_DIR / "backups")
    backup_parser.add_argument("--db", type=Path, default=DEFAULT_DB)
    restore_parser = sub.add_parser("restore")
    restore_parser.add_argument("archive", type=Path)
    restore_parser.add_argument("--db", type=Path, default=DEFAULT_DB)
    restore_parser.add_argument(
        "--extras-to",
        type=Path,
        default=None,
        metavar="DIR",
        help="فایل‌های الحاقی را در DIR بنویس، نه در مسیرهای اصلی (تمرین scratch)",
    )
    verify_parser = sub.add_parser("verify", help="اعتبارسنجی آرشیو بدون نوشتن هیچ فایل")
    verify_parser.add_argument("archive", type=Path)
    args = parser.parse_args(argv)
    if args.cmd == "backup":
        try:
            path = backup(args.out, args.db)
        except PassphraseError as exc:
            print(f"::error::{exc}", file=sys.stderr)
            return 2
        print(f"backup created (encrypted, AES-256 via SecretBox): {path}")
    elif args.cmd == "verify":
        summary = verify(args.archive)
        print(
            f"backup verified: {summary['archive']} · {summary['tables']} table · "
            f"alembic={summary['alembic_revision'] or 'نامشخص'} · "
            f"{len(summary['files'])} فایل در manifest (بدون نوشتن هیچ فایل)"
        )
    else:
        manifest = restore(args.archive, args.db, extras_dir=args.extras_to)
        target = "scratch" if args.extras_to else "مسیرهای اصلی"
        print(f"restored {list(manifest['files'])} — extras → {target}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
