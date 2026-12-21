"""روتر تاریخچهٔ یکپارچه (WC-407 / G-04)."""

from __future__ import annotations

from datetime import date

from fastapi import APIRouter, Depends, Query

from app.deps import CurrentUser, DbSession, require_permission
from app.errors import ApiError
from app.ids import MAX_SAFE_ID
from modules.history import service
from modules.history.schemas import HistoryOut

router = APIRouter(
    prefix="/history", tags=["history"], dependencies=[Depends(require_permission())]
)


@router.get(
    "",
    response_model=HistoryOut,
    summary="تاریخچهٔ یکپارچهٔ پرداخت و حضور با محدودیت نقش (WC-407)",
)
def list_history(
    db: DbSession,
    user: CurrentUser,
    from_date: str | None = Query(None, alias="from", description="شروع بازه (YYYY-MM-DD)"),
    to_date: str | None = Query(None, alias="to", description="پایان بازه (YYYY-MM-DD)"),
    member_id: int | None = Query(None, ge=1, le=MAX_SAFE_ID),
    event_type: str | None = Query(None, pattern="^(payment|checkin)$"),
    method: str | None = Query(None, pattern="^(cash|card|card_to_card|wallet|qr|face|manual)$"),
    limit: int = Query(100, ge=1, le=200),
):
    def _parse(value: str | None, label: str) -> date | None:
        if value is None:
            return None
        try:
            return date.fromisoformat(value)
        except ValueError as exc:
            raise ApiError(f"{label} باید به شکل YYYY-MM-DD باشد", code="invalid_date") from exc

    return service.list_history(
        db,
        user=user,
        from_day=_parse(from_date, "تاریخ شروع"),
        to_day=_parse(to_date, "تاریخ پایان"),
        member_id=member_id,
        event_type=event_type,
        method=method,
        limit=limit,
    )
