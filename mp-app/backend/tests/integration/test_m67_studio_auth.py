"""M67 — backend auth contract consumed by Studio's OTP session client."""

from __future__ import annotations

import pytest
from fastapi.testclient import TestClient

from app.config import settings
from app.main import create_app
from db.base import init_db, reset_engine

# WP 1.2 / F-02: این ماژول کد OTP را از پاسخ dev می‌خواند ⇒ opt-in صریح.
pytestmark = pytest.mark.usefixtures("dev_otp_echo")


def _me(client, token):
    return client.get("/api/v1/members/me", headers={"Authorization": f"Bearer {token}"})


def _login(client) -> dict:
    """درخواست و تأیید OTP ← جفت توکنی که Studio انتظار دارد."""
    requested = client.post("/api/v1/auth/otp/request", json={"phone": "09121234567"})
    assert requested.status_code == 200
    verified = client.post(
        "/api/v1/auth/otp/verify",
        json={"phone": "09121234567", "code": requested.json()["dev_code"]},
    )
    assert verified.status_code == 200
    return verified.json()


def _assert_pair_shape(pair: dict) -> None:
    assert isinstance(pair["access_token"], str) and pair["access_token"]
    assert isinstance(pair["refresh_token"], str) and pair["refresh_token"]
    assert pair["token_type"] == "bearer"
    assert pair["user"]["role"] == "member"


def _assert_rotation(client, pair: dict) -> dict:
    rotated = client.post("/api/v1/auth/refresh", json={"refresh_token": pair["refresh_token"]})
    assert rotated.status_code == 200
    next_pair = rotated.json()
    assert next_pair["access_token"] != pair["access_token"]
    assert next_pair["refresh_token"] != pair["refresh_token"]
    assert _me(client, pair["access_token"]).status_code == 401
    assert _me(client, next_pair["access_token"]).status_code == 200
    stale_refresh = client.post(
        "/api/v1/auth/refresh", json={"refresh_token": pair["refresh_token"]}
    )
    assert stale_refresh.status_code == 401
    return next_pair


def _assert_logout_revokes(client, next_pair: dict) -> None:
    logout = client.post(
        "/api/v1/auth/logout", json={"refresh_token": next_pair["refresh_token"]}
    )
    assert logout.status_code == 200
    assert logout.json() == {"status": "logged_out"}
    assert _me(client, next_pair["access_token"]).status_code == 401
    after_logout = client.post(
        "/api/v1/auth/refresh", json={"refresh_token": next_pair["refresh_token"]}
    )
    assert after_logout.status_code == 401


def test_otp_rotation_and_logout_revoke_refresh_session(tmp_path, monkeypatch) -> None:
    """OTP yields the pair Studio expects; rotation and logout invalidate old refreshes."""
    from cache.store import InMemoryCache, reset_cache
    from modules.auth.router import limiter

    monkeypatch.setattr(settings, "database_url", f"sqlite:///{tmp_path}/m67_auth.db")
    reset_engine()
    init_db()
    limiter.reset()
    reset_cache(InMemoryCache())

    try:
        with TestClient(create_app()) as client:
            pair = _login(client)
            _assert_pair_shape(pair)
            assert _me(client, pair["access_token"]).status_code == 200
            next_pair = _assert_rotation(client, pair)
            _assert_logout_revokes(client, next_pair)
    finally:
        reset_engine()
