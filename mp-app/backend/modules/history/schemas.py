"""اسکیمای پاسخ تاریخچهٔ یکپارچه (WC-407 / G-04)."""

from __future__ import annotations

from pydantic import BaseModel


class HistoryEventOut(BaseModel):
    event_type: str
    id: int
    member_id: int
    member_name: str
    occurred_at: str
    method: str
    amount_rial: int | None = None
    status: str | None = None
    reference_id: str = ""
    description: str = ""
    result: str | None = None
    denial_reason: str = ""
    checked_out_at: str | None = None


class HistoryLimitsOut(BaseModel):
    max_range_days: int | None
    events: list[str]
    methods: list[str]


class HistoryOut(BaseModel):
    items: list[HistoryEventOut]
    count: int
    from_date: str
    to_date: str
    event_type: str
    method: str | None = None
    member_id: int | None = None
    limits: HistoryLimitsOut
    rule_version: str
    generated_at: str
