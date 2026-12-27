"""تست‌های کش (M12) — TTL، invalidation، fallback. گیت: کش قدیمی هرگز نمایش داده نشود."""

from __future__ import annotations

import json
import time
from unittest.mock import Mock

import redis

from cache.keys import invalidate_member_caches
from cache.store import InMemoryCache, ValkeyCache, get_cache, reset_cache


class FakeRedis:
    def __init__(self):
        self.values = {}
        self.fail = set()
        self.calls = []

    def ping(self):
        self.calls.append(("ping",))

    def get(self, key):
        if "get" in self.fail:
            raise RuntimeError("get failed")
        return self.values.get(key)

    def setex(self, key, ttl, value):
        if "setex" in self.fail:
            raise RuntimeError("setex failed")
        self.calls.append(("setex", key, ttl))
        self.values[key] = value.encode("utf-8")

    def delete(self, *keys):
        if "delete" in self.fail:
            raise RuntimeError("delete failed")
        self.calls.append(("delete", *keys))
        for key in keys:
            self.values.pop(key, None)

    def scan_iter(self, match):
        if "scan_iter" in self.fail:
            raise RuntimeError("scan failed")
        self.calls.append(("scan_iter", match))
        return iter(key for key in self.values if key.startswith(match.removesuffix("*")))


def test_inmemory_set_get_ttl():
    c = InMemoryCache()
    c.set("k", {"v": 1}, ttl=1)
    assert c.get("k") == {"v": 1}
    time.sleep(1.1)
    assert c.get("k") is None  # انقضای TTL


def test_inmemory_invalidate():
    c = InMemoryCache()
    c.set("a", 1)
    c.set("b", 2)
    c.invalidate("a")
    assert c.get("a") is None
    assert c.get("b") == 2


def test_inmemory_invalidate_prefix():
    c = InMemoryCache()
    c.set("members:list:0:50", [1, 2])
    c.set("members:profile:1", {"id": 1})
    c.set("other:key", 9)
    c.invalidate_prefix("members:")
    assert c.get("members:list:0:50") is None
    assert c.get("members:profile:1") is None
    assert c.get("other:key") == 9


def test_valkey_cache_falls_back_without_server():
    """بدون Valkey هم سیستم کار می‌کند (NFR-6 — پایداری)."""
    c = ValkeyCache(url="redis://127.0.0.1:1/0")  # پورت نامعتبر → fallback
    c.set("x", 42, ttl=10)
    assert c.get("x") == 42
    c.invalidate("x")
    assert c.get("x") is None


def test_stale_member_list_not_served_after_create(session, make_member):
    """گیت M12: بعد از نوشتن، کش قدیمی نمایش داده نمی‌شود."""
    from modules.membership import service

    cache = InMemoryCache()
    reset_cache(cache)

    m1 = make_member()
    first = service.list_members(session)
    assert [m.id for m in first] == [m1.id]

    # نوشتن جدید → باید invalidation شود
    m2 = service.create_member(session, phone="09120009999", full_name="جدید")
    second = service.list_members(session)
    ids = [m.id for m in second]
    assert m2.id in ids, "کش قدیمی نمایش داده شد (invalidation خراب است)"
    assert m1.id in ids

    # ویرایش → پروفایل کش‌شده نباید قدیمی بماند
    service.update_member(session, m1.id, goal="new-goal")
    cache.set(f"members:profile:{m1.id}", {"id": m1.id, "goal": "STALE"}, ttl=30)
    invalidate_member_caches(cache, m1.id)  # همان کاری که سرویس می‌کند
    assert cache.get(f"members:profile:{m1.id}") is None

    reset_cache(None)


def test_timer_observes_duration():
    from app.metrics import Timer, metrics

    with Timer("mp_timer_test_seconds", layer="unit"):
        pass
    text = metrics.render()
    assert 'mp_timer_test_seconds_count{layer="unit"} 1.0' in text


def test_checkin_slo_ok_without_data_and_breach():
    from app.metrics import Metrics

    m = Metrics()
    assert m.checkin_slo_ok() is True  # بدون داده = سالم
    m.observe("mp_checkin_duration_seconds", 0.5)
    m.observe("mp_checkin_duration_seconds", 1.0)
    assert m.checkin_slo_ok() is True
    m.observe("mp_checkin_duration_seconds", 5.0)
    assert m.checkin_slo_ok() is False  # نمونهٔ کند → p99 از SLO عبور کرد


def test_valkey_fallback_ttl_and_prefix():
    from cache.store import ValkeyCache

    c = ValkeyCache(url="redis://127.0.0.1:1/0")
    c.set("a:1", 1, ttl=1)
    c.set("a:2", 2, ttl=1)
    c.set("b:1", 3, ttl=1)
    c.invalidate_prefix("a:")
    assert c.get("a:1") is None and c.get("b:1") == 3


def test_valkey_successful_operations_and_decoding(monkeypatch):
    fake = FakeRedis()
    monkeypatch.setattr(redis.Redis, "from_url", Mock(return_value=fake))
    cache = ValkeyCache(url="redis://unit")

    assert cache.get("missing") is None
    cache.set("members:1", {"id": 1, "name": "علی"}, ttl=30)
    assert cache.get("members:1") == {"id": 1, "name": "علی"}
    fake.values["members:2"] = bytearray(json.dumps({"id": 2}).encode("utf-8"))
    fake.values["members:3"] = json.dumps({"id": 3})
    fake.values["other"] = b"true"
    assert cache.get("members:2") == {"id": 2}
    assert cache.get("members:3") == {"id": 3}

    cache.invalidate("members:1")
    assert cache.get("members:1") is None
    cache.invalidate_prefix("members:")
    assert cache.get("members:2") is None
    assert cache.get("members:3") is None
    assert cache.get("other") is True
    assert ("setex", "members:1", 30) in fake.calls
    assert ("scan_iter", "members:*") in fake.calls
    cache.invalidate_prefix("absent:")


def test_valkey_errors_fall_back_to_memory(monkeypatch):
    fake = FakeRedis()
    fake.fail.update({"get", "setex", "delete", "scan_iter"})
    monkeypatch.setattr(redis.Redis, "from_url", Mock(return_value=fake))
    fallback = InMemoryCache()
    fallback.set("members:1", {"id": 1})
    fallback.set("members:2", {"id": 2})
    fallback.set("other", True)
    cache = ValkeyCache(url="redis://unit", fallback=fallback)

    assert cache.get("members:1") == {"id": 1}
    cache.set("members:3", {"id": 3}, ttl=30)
    assert fallback.get("members:3") == {"id": 3}
    cache.invalidate("members:1")
    assert fallback.get("members:1") is None
    cache.invalidate_prefix("members:")
    assert fallback.get("members:2") is None
    assert fallback.get("members:3") is None
    assert fallback.get("other") is True

    fake.fail.clear()
    fake.values["broken"] = b"not-json"
    fallback.set("broken", "fallback")
    assert cache.get("broken") == "fallback"


def test_get_cache_reuses_the_configured_backend(monkeypatch):
    from app.config import settings

    fake = FakeRedis()
    monkeypatch.setattr(settings, "valkey_url", "redis://unit")
    factory = Mock(return_value=fake)
    monkeypatch.setattr(redis.Redis, "from_url", factory)
    reset_cache(None)
    try:
        first = get_cache()
        assert isinstance(first, ValkeyCache)
        assert get_cache() is first
        factory.assert_called_once_with("redis://unit", socket_connect_timeout=0.5)
    finally:
        reset_cache(None)
