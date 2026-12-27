"""api.ir SMS contract and auth flows; transport is always mocked (no real SMS)."""

from __future__ import annotations

import http.client
import json
import logging
import urllib.error
from io import BytesIO
from urllib.request import Request

import pytest
from pydantic import ValidationError

from app import sms
from app.config import API_IR_SMS_BASE_URL, Settings, api_ir_sms_base_url, settings

TOKEN = "mock-api-ir-token-only"
PHONE = "09123456789"


class MockResponse(BytesIO):
    def __init__(self, body: bytes, status: int = 200):
        super().__init__(body)
        self.status = status


class MockTransport:
    def __init__(self):
        self.calls: list[tuple[Request, int]] = []
        self.status = 200
        self.body = self.envelope(True)
        self.error: BaseException | None = None

    @staticmethod
    def envelope(data):
        return json.dumps({"success": True, "code": 200, "message": "ok", "data": data}).encode()

    def __call__(self, request, *, timeout):
        self.calls.append((request, timeout))
        if self.error is not None:
            raise self.error
        return MockResponse(self.body, self.status)

    def payload(self, index=-1):
        return json.loads(self.calls[index][0].data)


@pytest.fixture()
def transport(monkeypatch):
    mock = MockTransport()
    monkeypatch.setattr(settings, "sms_provider", "api_ir")
    monkeypatch.setattr(settings, "sms_api_url", "")
    monkeypatch.setattr(settings, "sms_api_key", TOKEN)
    monkeypatch.setattr(sms, "_api_ir_open", mock)
    return mock


@pytest.mark.parametrize("provider_name", ["api_ir", "api.ir"])
def test_factory_supports_canonical_name_and_alias(monkeypatch, provider_name):
    monkeypatch.setattr(settings, "sms_provider", provider_name)
    provider = sms.get_sms_provider()
    assert isinstance(provider, sms.ApiIrProvider)
    assert provider.name == "api_ir"


def test_otp_request_uses_official_endpoint_bearer_and_verification_template(transport):
    assert sms.ApiIrProvider().send_otp(PHONE, "001234") is True
    [(request, timeout)] = transport.calls
    assert request.full_url == "https://s.api.ir/api/sw1/SmsOTP"
    assert request.get_method() == "POST"
    assert request.get_header("Authorization") == f"Bearer {TOKEN}"
    assert request.get_header("Accept") == "application/json"
    assert request.get_header("Content-type") == "application/json"
    assert TOKEN not in request.full_url
    assert timeout == 10
    assert transport.payload() == {"code": "001234", "mobile": PHONE, "template": 2}


@pytest.mark.parametrize(
    ("phone", "expected"),
    [
        (PHONE, PHONE),
        ("+989123456789", PHONE),
        ("00989123456789", PHONE),
        ("۰۹۱۲۳۴۵۶۷۸۹", PHONE),
        ("٠٩١٢٣٤٥٦٧٨٩", PHONE),
    ],
)
def test_mobile_is_normalized_for_provider(transport, phone, expected):
    assert sms.ApiIrProvider().send_otp(phone, "123456") is True
    assert transport.payload()["mobile"] == expected


@pytest.mark.parametrize("phone", ["+4915123456789", "09123", "08123456789", "0912345678a", ""])
def test_non_iranian_or_invalid_mobile_never_reaches_provider(transport, phone):
    assert sms.ApiIrProvider().send_otp(phone, "123456") is False
    assert sms.ApiIrProvider().send(phone, "message") is False
    assert transport.calls == []


@pytest.mark.parametrize("code", ["12345", "1234567", "abcdef", "۱۲۳۴۵۶", "12345\n", ""])
def test_invalid_otp_never_reaches_provider(transport, code):
    assert sms.ApiIrProvider().send_otp(PHONE, code) is False
    assert transport.calls == []


@pytest.mark.parametrize(
    ("data", "expected"),
    [(True, True), (False, False), (1, False), ("true", False), (None, False), ([], False)],
)
def test_otp_requires_exact_provider_boolean(transport, data, expected):
    transport.body = transport.envelope(data)
    assert sms.ApiIrProvider().send_otp(PHONE, "123456") is expected


def test_generic_sms_uses_separate_endpoint_and_preserves_persian(transport):
    transport.body = transport.envelope(1)
    message = "کد تست؛ پیام فارسی، ۱۲۳"
    assert sms.ApiIrProvider().send("+989123456789", message) is True
    [(request, _)] = transport.calls
    assert request.full_url == "https://s.api.ir/api/sw1/SendSms"
    assert transport.payload() == {"message": message, "mobiles": [PHONE]}
    assert message.encode() in request.data


@pytest.mark.parametrize(
    ("data", "expected"),
    [
        (True, True),
        (1, True),
        (2, True),
        ("1", True),
        ("0001", True),
        (False, False),
        (0, False),
        (-1, False),
        ("0", False),
        ("000", False),
        ("-1", False),
        ("12x", False),
        ("۱۲", False),
        (None, False),
        ({}, False),
    ],
)
def test_generic_sms_accepts_documented_positive_count(transport, data, expected):
    transport.body = transport.envelope(data)
    assert sms.ApiIrProvider().send(PHONE, "message") is expected


def test_empty_generic_message_is_rejected_without_request(transport):
    assert sms.ApiIrProvider().send(PHONE, "  ") is False
    assert transport.calls == []


@pytest.mark.parametrize(
    "body",
    [
        b'{"success":false,"data":true,"message":"provider-private-marker"}',
        b'{"success":"true","data":true}',
        b'{"success":true}',
        b'{"data":true}',
        b"[]",
        b"null",
        b"not-json-provider-private-marker",
        b"\xffprovider-private-marker",
        b'{"success":true,"data":' + b"1" * 5000 + b"}",
        b'{"success":true,"data":' + b"[" * 1500 + b"]" * 1500 + b"}",
        b"x" * 65_537,
    ],
)
def test_invalid_provider_envelope_fails_closed_and_redacts_body(transport, caplog, body):
    transport.body = body
    assert sms.ApiIrProvider().send_otp(PHONE, "123456") is False
    assert "provider-private-marker" not in caplog.text
    assert TOKEN not in caplog.text


@pytest.mark.parametrize("status", [302, 400, 401, 429, 503])
def test_non_success_http_status_never_counts_as_sent(transport, status):
    transport.status = status
    assert sms.ApiIrProvider().send_otp(PHONE, "123456") is False
    assert len(transport.calls) == 1


@pytest.mark.parametrize(
    "error",
    [
        urllib.error.HTTPError("https://s.api.ir/private-marker", 401, "private-marker", {}, None),
        urllib.error.URLError("private-marker"),
        TimeoutError("private-marker"),
        http.client.IncompleteRead(b"private-marker"),
        ConnectionResetError("private-marker"),
    ],
)
def test_network_failures_redact_exception_text_and_keep_traceback(transport, caplog, error):
    caplog.set_level(logging.ERROR, logger="mp.sms")
    transport.error = error
    assert sms.ApiIrProvider().send_otp(PHONE, "123456") is False
    assert "private-marker" not in caplog.text
    assert TOKEN not in caplog.text
    assert caplog.records[-1].exc_info is not None
    assert len(transport.calls) == 1


def test_redirects_are_disabled_even_for_same_origin(transport):
    handler = sms._NoRedirect()
    request = Request("https://s.api.ir/api/sw1/SmsOTP")
    assert (
        handler.redirect_request(request, None, 302, "redirect", {}, "https://evil.invalid") is None
    )
    assert (
        handler.redirect_request(request, None, 302, "redirect", {}, "https://s.api.ir/other")
        is None
    )


@pytest.mark.parametrize(
    "url",
    ["", API_IR_SMS_BASE_URL, "https://s.api.ir/", "https://s.api.ir:443/"],
)
def test_origin_allows_only_default_or_official_base(transport, monkeypatch, url):
    monkeypatch.setattr(settings, "sms_api_url", url)
    assert api_ir_sms_base_url(url) == API_IR_SMS_BASE_URL
    assert sms.ApiIrProvider().send_otp(PHONE, "123456") is True
    assert transport.calls[0][0].full_url == "https://s.api.ir/api/sw1/SmsOTP"


@pytest.mark.parametrize(
    "url",
    [
        "http://s.api.ir",
        "https://s.api.ir.evil.invalid",
        "https://s.api.ir@evil.invalid",
        "https://user:private-marker@s.api.ir",
        "https://s.api.ir:444",
        "https://s.api.ir:invalid",
        "https://s.api.ir/api",
        "https://s.api.ir?token=private-marker",
        "https://s.api.ir#private-marker",
        "https://[broken",
    ],
)
def test_nonofficial_origin_fails_without_request_or_secret_log(
    transport, monkeypatch, caplog, url
):
    monkeypatch.setattr(settings, "sms_api_url", url)
    assert api_ir_sms_base_url(url) is None
    assert sms.ApiIrProvider().send_otp(PHONE, "123456") is False
    assert transport.calls == []
    assert "private-marker" not in caplog.text
    assert TOKEN not in caplog.text


@pytest.mark.parametrize("token", ["", " ", "private-marker\nInjected: yes", "private-marker-کد"])
def test_invalid_token_is_rejected_without_network_or_log(transport, monkeypatch, caplog, token):
    monkeypatch.setattr(settings, "sms_api_key", token)
    assert sms.ApiIrProvider().send_otp(PHONE, "123456") is False
    assert transport.calls == []
    assert "private-marker" not in caplog.text


def _production(**overrides):
    import base64

    return Settings(
        _env_file=None,
        **{
            "environment": "production",
            "secret_key": "S" * 64,
            "biometric_key": base64.b64encode(b"B" * 32).decode("ascii"),
            "sms_provider": "api_ir",
            "sms_api_key": TOKEN,
            "trusted_proxies": "172.18.0.2",
            "valkey_url": "redis://valkey:6379/0",
            "cors_origins": "https://studio.example.test",
            "payment_gateway": "manual",
            "payment_sandbox": False,
            **overrides,
        },
    )


@pytest.mark.parametrize("provider", ["api_ir", "api.ir"])
def test_production_requires_key_but_not_url_username_password_or_originator(provider):
    config = _production(sms_provider=provider)
    assert config.sms_provider == provider
    assert config.sms_api_key == TOKEN
    assert (
        config.sms_api_url
        == config.sms_username
        == config.sms_password
        == config.sms_originator
        == ""
    )
    assert (
        _production(sms_provider=provider, sms_api_url=API_IR_SMS_BASE_URL).sms_provider == provider
    )


@pytest.mark.parametrize(
    ("override", "expected"),
    [
        ({"sms_api_key": ""}, "MP_SMS_API_KEY"),
        ({"sms_api_key": "  "}, "MP_SMS_API_KEY"),
        ({"sms_api_key": "bad\nkey"}, "MP_SMS_API_KEY"),
        ({"sms_api_url": "https://evil.invalid"}, "MP_SMS_API_URL"),
        ({"sms_api_url": "http://s.api.ir"}, "MP_SMS_API_URL"),
        ({"sms_api_url": "https://s.api.ir/api"}, "MP_SMS_API_URL"),
        ({"sms_api_url": "https://s.api.ir:invalid"}, "MP_SMS_API_URL"),
        ({"allow_dev_otp_echo": True}, "MP_ALLOW_DEV_OTP_ECHO"),
    ],
)
def test_invalid_production_api_ir_configuration_is_rejected(override, expected):
    with pytest.raises(ValidationError) as exc:
        _production(**override)
    assert expected in str(exc.value)
    assert TOKEN not in str(exc.value)


def test_generic_provider_receives_original_text_and_dev_echo_is_not_changed(monkeypatch):
    class Generic:
        name = "other"

        def __init__(self):
            self.calls = []

        def send(self, phone, text):
            self.calls.append((phone, text))
            return True

    generic = Generic()
    assert sms.send_otp(generic, PHONE, "123456", "text: 123456") is True
    assert generic.calls == [(PHONE, "text: 123456")]
    monkeypatch.setattr(settings, "sms_provider", "dev")
    assert isinstance(sms.get_sms_provider(), sms.DevSmsProvider)


def test_auth_login_and_phone_change_use_mocked_api_ir_and_never_echo(
    client, transport, monkeypatch
):
    monkeypatch.setattr(settings, "allow_dev_otp_echo", True)
    new_phone = "09351234567"
    requested = client.post("/api/v1/auth/otp/request", json={"phone": PHONE})
    assert requested.status_code == 200, requested.text
    assert "dev_code" not in requested.json()
    login_code = transport.payload()["code"]
    assert len(login_code) == 6
    verified = client.post("/api/v1/auth/otp/verify", json={"phone": PHONE, "code": login_code})
    assert verified.status_code == 200, verified.text
    headers = {"Authorization": f"Bearer {verified.json()['access_token']}"}

    started = client.post(
        "/api/v1/auth/phone-change/request", json={"new_phone": new_phone}, headers=headers
    )
    assert started.status_code == 200, started.text
    assert "dev_code" not in started.json()
    challenge_id = started.json()["challenge_id"]
    old_code = transport.payload()["code"]
    old_verified = client.post(
        "/api/v1/auth/phone-change/verify-old",
        json={"challenge_id": challenge_id, "code": old_code},
        headers=headers,
    )
    assert old_verified.status_code == 200, old_verified.text
    new_code = transport.payload()["code"]
    confirmed = client.post(
        "/api/v1/auth/phone-change/confirm",
        json={"challenge_id": challenge_id, "code": new_code},
        headers=headers,
    )
    assert confirmed.status_code == 200, confirmed.text
    assert confirmed.json() == {"status": "phone_changed", "phone": new_phone}
    assert [transport.payload(i)["mobile"] for i in range(3)] == [PHONE, PHONE, new_phone]
    assert all(transport.payload(i)["template"] == 2 for i in range(3))
    assert all(request.full_url.endswith("/SmsOTP") for request, _ in transport.calls)
    assert len(transport.calls) == 3


def test_auth_reports_provider_rejection_without_dev_code(client, transport, monkeypatch):
    monkeypatch.setattr(settings, "allow_dev_otp_echo", True)
    transport.body = transport.envelope(False)
    response = client.post("/api/v1/auth/otp/request", json={"phone": PHONE})
    assert response.status_code == 400
    assert response.json()["error"]["code"] == "sms_failed"
    assert "dev_code" not in response.json()
    assert len(transport.calls) == 1


def test_provider_logs_never_include_phone_otp_or_key(transport, caplog):
    caplog.set_level(logging.ERROR, logger="mp.sms")
    assert sms.ApiIrProvider().send_otp(PHONE, "654321") is True
    transport.body = transport.envelope(False)
    assert sms.ApiIrProvider().send_otp(PHONE, "654321") is False
    assert PHONE not in caplog.text
    assert "654321" not in caplog.text
    assert TOKEN not in caplog.text


def test_compose_forwards_key_only_to_backend_and_template_keeps_it_empty():
    from pathlib import Path

    import yaml

    backend = Path(__file__).resolve().parents[2]
    template = (backend / ".env.example").read_text(encoding="utf-8").splitlines()
    assert "MP_SMS_PROVIDER=api_ir" in template
    assert "MP_SMS_API_KEY=" in template
    for stack in ("deploy", "infra"):
        compose = yaml.safe_load(
            (backend.parent / stack / "docker-compose.yml").read_text(encoding="utf-8")
        )
        services = compose["services"]
        assert services["backend"]["environment"]["MP_SMS_API_KEY"] == "${MP_SMS_API_KEY:-}"
        assert services["backend"]["environment"]["MP_SMS_API_URL"] == "${MP_SMS_API_URL:-}"
        for name, service in services.items():
            if name != "backend":
                assert "MP_SMS_API_KEY" not in service.get("environment", {})
