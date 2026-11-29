"""G37 `CARD_TO_CARD_ONLY` — OPS-05: پول فقط کارت‌به‌کارت، و «درگاه» فقط یک کلمه نباشد.

# چرا این گیت

`test_phase3_no_online_gateway.py` نشان می‌دهد `get_gateway()` با `manual`s خطا می‌دهد و
متد `zarinpal` رد می‌شود. دو حفره باقی مانده بود و این دور بسته شد:

۱. **ثبتِ درگاه اینترنتی در `shop/gateways`:** مالک می‌توانست `kind="zarinpal"` را با کلید
   ثابت و `is_enabled=true` ثبت کند؛ پول از آن مسیر نمی‌رفت (`manual`)، ولی داشبورد
   «درگاه فعال» نشان می‌داد. مرز حالا در سرویس است، نه فقط در UI.
۲. **UI استودیو** همان دو گزینه را در فرم مالک نشان می‌داد.

# چه چیزی اثبات نمی‌شود

حساب بانکی باشگاه و تطبیق دستی مرجع کارت‌به‌کارت ⇒ `DEVICE_REQUIRED`/`OWNER_DECISION`.
"""

from __future__ import annotations

import json
import re
from pathlib import Path

from app.config import Settings

REPO = Path(__file__).resolve().parents[4]
ROUTES = REPO / "mp-app" / "backend" / "api" / "routes.json"
STUDIO_SRC = REPO / "mp-app" / "studio" / "src"


def test_defaults_are_card_to_card_and_purchase_is_closed():
    settings = Settings(environment="development")
    assert settings.payment_gateway == "manual"
    assert settings.shop_online_purchase_enabled is False


def test_no_online_gateway_token_survives_anywhere_in_the_studio():
    r"""صفرِ مطلق: هیچ `zarinpal`/`idpay` در `src/**/*.{ts,tsx}` — نه فقط `value:`.

    نسخهٔ اول این گیت فقط `value:\s*"zarinpal"` را می‌گرفت: `<option value="zarinpal">`
    (بدون `:`) و نوعِ `kind: "zarinpal" | …` در `lib/api.ts` از آن رد می‌شدند. حالا کل
    توکن ممنوع است، در هر دو پسوند و با هر شکل (`value:`, `value=`, `kind:`, union،
    مقایسه، پیش‌فرض پارامتر).
    """
    offenders: list[str] = []
    for path in STUDIO_SRC.rglob("*"):
        if path.suffix not in {".ts", ".tsx"}:
            continue
        for line_no, line in enumerate(path.read_text(encoding="utf-8").splitlines(), start=1):
            if re.search(r"zarinpal|idpay", line, re.IGNORECASE):
                offenders.append(f"{path.relative_to(REPO)}:{line_no}: {line.strip()[:80]}")
    assert offenders == [], offenders


def test_the_missing_shapes_are_really_detected(tmp_path):
    """اثباتِ خودِ الگو: سه شکلی که نسخهٔ قبلی نمی‌گرفت، حالا گرفته می‌شوند."""
    pattern = re.compile(r"zarinpal|idpay", re.IGNORECASE)
    samples = [
        '<option value="zarinpal">زرین‌پال</option>',
        'const x = { value: "zarinpal" };',
        'kind: "zarinpal" | "idpay" | "card_to_card"',
        'checkout("idpay")',
    ]
    for sample in samples:
        assert pattern.search(sample), sample
    tmp_path.joinpath("probe.tsx").write_text(samples[0], encoding="utf-8")
    assert pattern.search(tmp_path.joinpath("probe.tsx").read_text(encoding="utf-8"))


def test_online_gateway_kinds_are_rejected_at_both_layers(client, monkeypatch):
    """دو لایه: API با ۴۲۲ (schema)، سرویس با ۴۰۹ (اگر کسی schema را شل کند)."""
    from app.config import settings as live_settings
    from app.errors import ApiError
    from app.security.jwt import create_access_token
    from db.base import get_session_factory
    from db.models import User
    from modules.shop import service as shop_service

    monkeypatch.setattr(live_settings, "payment_gateway", "manual")
    with get_session_factory()() as s:
        owner = User(phone="09600001234", full_name="مالک-گیت", role="super_admin")
        s.add(owner)
        s.commit()
        owner_id = owner.id
        headers = {"Authorization": f"Bearer {create_access_token(owner_id, 'super_admin')}"}

    # لایهٔ ۱ — API: امتناع در سطح schema
    for kind in ("zarinpal", "idpay"):
        response = client.post(
            "/api/v1/shop/gateways",
            json={"kind": kind, "title": f"{kind}-pretend", "is_enabled": True, "secret_key": "x"},
            headers=headers,
        )
        assert response.status_code == 422, response.text

    # لایهٔ ۲ — سرویس: مستقیم هم پذیرفته نمی‌شود
    with get_session_factory()() as s:
        actor = s.get(User, owner_id)
        for kind in ("zarinpal", "idpay"):
            try:
                shop_service.upsert_gateway(
                    s, actor=actor, payload={"kind": kind, "title": "pretend", "is_enabled": True}
                )
            except ApiError as exc:
                assert exc.code == "online_gateway_removed"
            else:  # pragma: no cover
                raise AssertionError(f"{kind} از لایهٔ سرویس پذیرفته شد")

    # گیت نباید همه را ببندد: کارت‌به‌کارت پذیرفته می‌شود.
    allowed = client.post(
        "/api/v1/shop/gateways",
        json={
            "kind": "card_to_card",
            "title": "کارت باشگاه",
            "is_enabled": True,
            "card_number": "6037991234567890",
            "card_holder": "باشگاه",
        },
        headers=headers,
    )
    assert allowed.status_code in {200, 201}, allowed.text


def test_no_online_gateway_adapter_survives():
    from modules.payments import gateway

    assert not hasattr(gateway, "ZarinpalAdapter")
    with_pg = Settings(environment="development")
    assert with_pg.payment_gateway == "manual"


def test_payment_routes_have_no_public_gateway_checkout():
    spec = json.loads(ROUTES.read_text(encoding="utf-8"))
    paths = [path for path in spec.get("paths", {}) if "payment" in path]
    assert any("receipt" in path for path in paths), paths
    assert not [path for path in paths if re.search(r"checkout/online|/pay-gateway", path)]


def test_docs_state_the_card_to_card_decision():
    todo = (REPO / "docs" / "MuscleParadise" / "TODO-PWA-RELEASE-2026-11-23.fa.md").read_text(
        encoding="utf-8"
    )
    assert "کارت‌به‌کارت" in todo
    assert "پرداخت آنلاین فعال" not in todo
