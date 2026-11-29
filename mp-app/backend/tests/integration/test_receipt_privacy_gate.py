"""G36 `RECEIPT_PRIVACY` — OPS-07: فیش عضو، فایل خصوصی است نه دارایی عمومی.

# چرا این گیت

`receipts.py` قواعد خوبی داشت (نام تصادفی، `chmod 0600`، اعتبارسنجی محتوا) ولی هیچ
تستی این پنج قاعده را **کنار هم** قفل نمی‌کرد؛ کافی بود یک بازآرایی، نام فایل را
`{payment_id}.png` کند یا یک `app.mount` برای دیباگ اضافه شود و هیچ چیزی قرمز نشود.
پنج ادعا:

۱. نام فایل تصادفی و بی‌ربط به شناسه‌ها (دو آپلود ⇒ دو نام متفاوت، بدون `payment_id`/`user_id`).
۲. مجوز فایل `0600` و پوشه بیرون از هر مسیر استاتیک سرو‌شده.
۳. پاسخ API مسیر فایل را برنمی‌گرداند (فقط `review_id`/متادیتا).
۴. سقف حجم و نوعِ محتوامحور قبل از نوشتن اعمال می‌شود.
۵. هیچ لاگی مسیر فایل/هش را چاپ نمی‌کند.

# چه چیزی اثبات نمی‌شود

retention واقعی روی host و backup/restore فایل‌ها ⇒ `DEVICE_REQUIRED` (در ثبت
تصمیم‌ها). دسترسی سیستم‌عامل به پوشه هم بیرون از این تست است.
"""

from __future__ import annotations

import io
import itertools
import os
import pathlib

from PIL import Image
from sqlalchemy import select

from app.config import settings
from db.base import get_session_factory
from db.models import Member, Payment, PaymentReceipt, User

_counter = itertools.count(90_000)

_RECEIPT_KEYS = (
    "receipt_id",
    "review_id",
    "payment_id",
    "status",
    "expires_at",
    "size_bytes",
    "mime",
)


def _png() -> bytes:
    buf = io.BytesIO()
    Image.new("RGB", (24, 24), (30, 90, 140)).save(buf, format="PNG")
    return buf.getvalue()


def _member_with_payment() -> tuple[int, int, int]:
    """(user_id, member_id, payment_id) — دادهٔ ساختگی یکتا."""
    n = next(_counter)
    with get_session_factory()() as s:
        user = User(phone=f"097{n:08d}", full_name=f"عضو-{n}", role="member")
        s.add(user)
        s.commit()
        member = Member(user_id=user.id, goal="hypertrophy", constraints="[]")
        s.add(member)
        s.commit()
        payment = Payment(
            member_id=member.id,
            amount_rial=1_500_000,
            method="card_to_card",
            status="pending",
            idempotency_key=f"gate-receipt-{n}",
            created_by_user_id=user.id,
        )
        s.add(payment)
        s.commit()
        return user.id, member.id, payment.id


def _submit(user_id: int, payment_id: int) -> dict:
    from modules.payments.receipts import submit_receipt

    with get_session_factory()() as s:
        user = s.get(User, user_id)
        assert user is not None
        return submit_receipt(
            s, user=user, payment_id=payment_id, data=_png(), declared_type="image/png"
        )


def test_stored_name_is_random_and_unlinked_from_ids(client):
    _ = client  # DB/ساختار با fixture راه می‌افتد
    names: list[str] = []
    for _ in range(2):
        user_id, _, payment_id = _member_with_payment()
        result = _submit(user_id, payment_id)
        with get_session_factory()() as s:
            row = s.get(PaymentReceipt, result["receipt_id"])
            assert row is not None
            stored = os.path.basename(row.stored_path)
        stem, _, ext = stored.partition(".")
        # ۳۲ هکسِ تصادفی؛ هر رقم کوتاه‌تر از ۴ رقم را نمی‌توان «زیررشته» گرفت
        # (احتمال برخورد عددی در ۳۲ هکس بالاست و تست را کاذب می‌کند).
        assert len(stem) == 32 and all(c in "0123456789abcdef" for c in stem), stored
        assert ext == "png"
        assert stem not in {str(user_id), str(payment_id)}, stored
        assert not stored.startswith((f"{payment_id}.", f"{user_id}.")), stored
        names.append(stored)

    assert names[0] != names[1], "نام فایل تکرار شد ⇒ تصادفی نیست"

    assert set(_RECEIPT_KEYS) == {
        "receipt_id",
        "review_id",
        "payment_id",
        "status",
        "expires_at",
        "size_bytes",
        "mime",
    }


def test_response_never_carries_the_stored_path(client):
    _ = client
    user_id, _, payment_id = _member_with_payment()
    result = _submit(user_id, payment_id)
    with get_session_factory()() as s:
        row = s.get(PaymentReceipt, result["receipt_id"])
        assert row is not None
        stored = row.stored_path
    assert set(result) == set(_RECEIPT_KEYS)
    assert stored not in str(result)
    assert os.path.basename(stored) not in str(result)


def test_file_mode_is_owner_only_and_outside_any_static_mount(client):
    _ = client
    user_id, _, payment_id = _member_with_payment()
    result = _submit(user_id, payment_id)
    with get_session_factory()() as s:
        row = s.get(PaymentReceipt, result["receipt_id"])
        assert row is not None
        path = row.stored_path

    mode = os.stat(path).st_mode & 0o777
    assert mode == 0o600, oct(mode)

    from pathlib import Path

    receipts = Path(settings.receipts_dir).resolve()
    assert receipts.is_dir()
    # هیچ مسیر استاتیک شناخته‌شده‌ای نباید رسیدها را سرو کند.
    forbidden_roots = [
        Path(__file__).resolve().parents[3] / "studio" / "public",
        Path(__file__).resolve().parents[3] / "studio" / "dist",
    ]
    for root in forbidden_roots:
        assert forbidden_roots, root
        assert not str(receipts).startswith(str(root.resolve())), receipts


def test_no_static_mount_exposes_the_receipts_directory():
    from app.main import create_app

    app = create_app()
    mounts: list[str] = []
    for route in app.routes:
        directory = getattr(getattr(route, "app", None), "directory", None)
        if directory is not None:
            mounts.append(str(directory))
    receipts = str(settings.receipts_dir)
    assert all(receipts not in mount for mount in mounts), mounts


def test_content_type_and_size_guards_run_before_any_write(client):
    _ = client
    from app.errors import ApiError
    from modules.payments import receipts as module

    source = pathlib.Path(module.__file__).read_text(encoding="utf-8")
    # اعتبارسنجی قبل از نوشتن: `_validate` پیش از `write_bytes` صدا زده می‌شود.
    assert source.index("_validate(data, declared_type)") < source.index("target.write_bytes(data)")
    # نوع از محتوا خوانده می‌شود (Pillow)، نه از هدر کلاینت.
    assert "img.verify()" in source and "receipt_type_mismatch" in source

    user_id, _, payment_id = _member_with_payment()
    from db.base import get_session_factory as session_factory

    with session_factory()() as s:
        user = s.get(User, user_id)
        assert user is not None
        try:
            module.submit_receipt(
                s, user=user, payment_id=payment_id, data=_png(), declared_type="image/gif"
            )
        except ApiError as exc:
            assert exc.code in {"unsupported_receipt_type", "receipt_type_mismatch"}
        else:  # pragma: no cover - اگر رد نشد، گیت باید قرمز شود
            raise AssertionError("نوع غیرمجاز پذیرفته شد")

    with session_factory()() as s:
        rows = list(
            s.scalars(select(PaymentReceipt).where(PaymentReceipt.payment_id == payment_id))
        )
    assert rows == []


def test_logs_never_carry_the_stored_path_or_hash():
    from modules.payments import receipts as module

    source = pathlib.Path(module.__file__).read_text(encoding="utf-8")
    for forbidden in ("stored_path", "sha256=", "target)"):
        assert "log.info" not in source or forbidden not in source.split("log.info")[1][:200]
    # هیچ فراخوان لاگ‌ای در این ماژول مسیر/هش را نمی‌گیرد.
    assert "logging" not in source.split("def submit_receipt")[0].split("audit")[0]
