"""Regression gates for the audited PostgreSQL and bearer/OpenAPI contracts."""

from __future__ import annotations

import os
import subprocess
import sys
from pathlib import Path

import pytest
from sqlalchemy import text
from sqlalchemy.dialects import postgresql, sqlite
from sqlalchemy.pool import StaticPool

from app.main import create_app
from db.base import _engine_options, get_engine

BACKEND = Path(__file__).resolve().parents[2]


def _alembic(url: str, *args: str) -> subprocess.CompletedProcess:
    return subprocess.run(
        [sys.executable, "-m", "alembic", *args],
        cwd=BACKEND,
        env={**os.environ, "MP_ENVIRONMENT": "development", "MP_DATABASE_URL": url},
        capture_output=True,
        text=True,
        timeout=180,
        check=False,
    )


def test_engine_options_are_dialect_specific() -> None:
    for url in ("postgresql://host/db", "postgresql+psycopg://host/db"):
        opts = _engine_options(url)
        assert "connect_args" not in opts
        assert opts["pool_size"] > 0 and opts["pool_pre_ping"] is True
    file_opts = _engine_options("sqlite:///./sample.db")
    assert file_opts["connect_args"] == {"check_same_thread": False, "timeout": 15}
    assert file_opts["_sqlite_pragmas"] is True
    for url in (
        "sqlite://",
        "sqlite:///:memory:",
        "sqlite:///file:shared?mode=memory&cache=shared&uri=true",
    ):
        opts = _engine_options(url)
        assert opts["poolclass"] is StaticPool
        assert "pool_size" not in opts and "pool_recycle" not in opts
        assert opts["connect_args"] == {"check_same_thread": False}


def test_coupon_boolean_defaults_compile_for_both_dialects() -> None:
    from db.models import Coupon

    default = Coupon.__table__.c.is_active.server_default
    assert default is not None
    assert str(default.arg.compile(dialect=postgresql.dialect())) == "true"
    assert str(default.arg.compile(dialect=sqlite.dialect())) == "1"


def test_openapi_security_and_error_envelopes_match_runtime_contract() -> None:
    spec = create_app().openapi()
    assert spec["components"]["securitySchemes"]["BearerAuth"]["scheme"] == "bearer"
    assert spec["components"]["securitySchemes"]["MetricsBearer"]["scheme"] == "bearer"
    assert spec["components"]["schemas"]["ApiErrorEnvelope"]["required"] == ["error"]
    protected = 0
    for path_item in spec["paths"].values():
        for operation in path_item.values():
            if not isinstance(operation, dict) or not operation.get("security"):
                continue
            protected += 1
            for status in ("401", "403"):
                response = operation["responses"][status]
                assert response["content"]["application/json"]["schema"] == {
                    "$ref": "#/components/schemas/ApiErrorEnvelope"
                }
    assert protected > 100
    assert spec["paths"]["/api/v1/auth/sessions"]["get"]["security"] == [{"BearerAuth": []}]
    assert not spec["paths"]["/api/v1/auth/sessions"]["get"].get("parameters")
    assert spec["paths"]["/api/v1/metrics"]["get"]["security"] == [{"MetricsBearer": []}]
    assert not spec["paths"]["/health"]["get"].get("security")
    assert not spec["paths"]["/api/v1/auth/otp/request"]["post"].get("security")
    assert "401" in spec["paths"]["/api/v1/auth/otp/verify"]["post"]["responses"]
    assert "401" in spec["paths"]["/api/v1/auth/refresh"]["post"]["responses"]


def test_postgresql_offline_upgrade_generates_complete_sql() -> None:
    result = _alembic("postgresql+psycopg://unused@localhost/offline", "upgrade", "head", "--sql")
    assert result.returncode == 0, result.stderr[-4000:]
    assert "is_active BOOLEAN DEFAULT true NOT NULL" in result.stdout
    assert "DROP INDEX IF EXISTS ix_class_bookings_updated_at" in result.stdout
    assert "DROP INDEX IF EXISTS ix_gym_classes_updated_at" in result.stdout
    assert "DO $guard$" in result.stdout
    assert "RAISE EXCEPTION 'duplicate non-empty payment gateway authorities" in result.stdout
    assert "UPDATE alembic_version SET version_num=" in result.stdout


@pytest.mark.skipif(
    not os.environ.get("MP_TEST_POSTGRES_URL"), reason="MP_TEST_POSTGRES_URL not set"
)
def test_postgresql_engine_and_migrations_round_trip() -> None:
    url = os.environ["MP_TEST_POSTGRES_URL"]
    engine = get_engine(url)
    try:
        with engine.connect() as connection:
            assert connection.execute(text("SELECT 1")).scalar_one() == 1
    finally:
        engine.dispose()

    for args in (
        ("upgrade", "head"),
        ("check",),
        ("downgrade", "base"),
        ("upgrade", "head"),
        ("check",),
    ):
        result = _alembic(url, *args)
        output = result.stdout + result.stderr
        assert result.returncode == 0, output[-6000:]
        if args == ("check",):
            assert "No new upgrade operations detected" in output

    engine = get_engine(url)
    try:
        with engine.connect() as connection:
            transaction = connection.begin()
            try:
                result = connection.execute(
                    text(
                        "INSERT INTO coupons (code, kind, value) VALUES ('PG-CONTRACT', 'percent', 10) RETURNING is_active"
                    )
                )
                assert result.scalar_one() is True
            finally:
                transaction.rollback()
    finally:
        engine.dispose()
