"""Bounded reading shared by payment and expense receipt endpoints."""

from __future__ import annotations

from typing import TYPE_CHECKING

from app.config import settings
from app.errors import ApiError

if TYPE_CHECKING:
    from starlette.datastructures import UploadFile

_CHUNK_BYTES = 64 * 1024


def receipt_too_large(limit: int) -> ApiError:
    size = f"{limit // (1024 * 1024)} مگابایت" if limit >= 1024 * 1024 else f"{limit} بایت"
    return ApiError(f"حجم فیش بیش از سقف {size} است", status_code=413, code="receipt_too_large")


async def read_receipt_upload(file: UploadFile) -> bytes:
    """Read at most one byte beyond the configured cap; never request an unbounded read."""
    limit = settings.receipt_max_bytes
    declared_size = getattr(file, "size", None)
    if limit < 0 or (isinstance(declared_size, int) and declared_size > limit):
        raise receipt_too_large(limit)
    chunks = bytearray()
    while len(chunks) <= limit:
        chunk = await file.read(min(_CHUNK_BYTES, limit + 1 - len(chunks)))
        if not chunk:
            break
        chunks.extend(chunk)
        if len(chunks) > limit:
            raise receipt_too_large(limit)
    return bytes(chunks)
