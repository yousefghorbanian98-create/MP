"""Receipt upload must stop before reading an unbounded file into memory."""

from __future__ import annotations

import pytest

from app.config import settings
from app.errors import ApiError
from app.receipt_upload import read_receipt_upload


class TrackingUpload:
    def __init__(self, data: bytes, *, size: int | None = None, chunk: int | None = None):
        self.data = data
        self.size = size
        self.chunk = chunk
        self.position = 0
        self.requests: list[int] = []

    async def read(self, size: int = -1) -> bytes:
        assert size >= 0, "unbounded upload read"
        self.requests.append(size)
        amount = size if self.chunk is None else min(size, self.chunk)
        data = self.data[self.position : self.position + amount]
        self.position += len(data)
        return data


@pytest.mark.parametrize("data", [b"", b"12345678"])
async def test_receipt_at_or_below_limit_is_read_completely(monkeypatch, data: bytes) -> None:
    monkeypatch.setattr(settings, "receipt_max_bytes", 8)
    upload = TrackingUpload(data, chunk=3)
    assert await read_receipt_upload(upload) == data
    assert upload.requests and all(0 < size <= 9 for size in upload.requests)


async def test_receipt_stops_after_limit_plus_one(monkeypatch) -> None:
    monkeypatch.setattr(settings, "receipt_max_bytes", 8)
    upload = TrackingUpload(b"123456789" * 1000, chunk=3)
    with pytest.raises(ApiError) as exc:
        await read_receipt_upload(upload)
    assert exc.value.status_code == 413
    assert exc.value.code == "receipt_too_large"
    assert upload.position == 9
    assert upload.requests and all(0 < size <= 9 for size in upload.requests)


async def test_declared_oversize_is_rejected_before_reading(monkeypatch) -> None:
    monkeypatch.setattr(settings, "receipt_max_bytes", 8)
    upload = TrackingUpload(b"irrelevant", size=9)
    with pytest.raises(ApiError) as exc:
        await read_receipt_upload(upload)
    assert exc.value.status_code == 413
    assert not upload.requests
