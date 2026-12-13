"""بازخورد ست‌به‌ست (G1) — نسخهٔ `set-feedback-1.0` (M38-c2).

هر ست با RIR/درد عضلانی ثبت می‌شود ← پیشنهاد جلسهٔ بعد (وزن/حجم) با دلیل.
هیچ عددی از LLM نمی‌آید (E04) — وزن از autoreg-1.0 (قانون ۲ برای ۲)، حجم از قواعد درد.
"""

from __future__ import annotations

from app.errors import ApiError
from engine.autoreg import suggest_next_weight

SET_FEEDBACK_VERSION = "set-feedback-1.0"

SORENESS_DELOAD = 7  # درد شدید ← کاهش حجم
SORENESS_OK = 3  # درد خفیف/بدون درد ← حجم عادی


def _rpe_from_rir(rir: float | None) -> float | None:
    if rir is None:
        return None
    return max(1.0, min(10.0, 10.0 - float(rir)))


def _group_entries(entries: list[dict]) -> dict[str, list[dict]]:
    per_movement: dict[str, list[dict]] = {}
    for entry in entries:
        mid = entry.get("movement_id")
        if not mid:
            raise ApiError("movement_id الزامی است", code="invalid_entry")
        soreness = entry.get("soreness")
        if soreness is not None and not 0 <= soreness <= 10:
            raise ApiError("درد باید بین ۰ و ۱۰ باشد", code="invalid_soreness")
        per_movement.setdefault(mid, []).append(entry)
    return per_movement


def _weight_advice(last: dict) -> dict:
    last_weight = float(last.get("weight", 0) or 0)
    if last_weight <= 0:
        return {
            "next_weight": 0.0,
            "action": "keep_bodyweight",
            "reason": "حرکت با وزن بدن — پیشرفت از طریق تکرار/سطح نردبان",
        }
    return suggest_next_weight(
        last_weight=last_weight,
        reps_done=int(last.get("reps_done", 0)),
        target_reps=int(last.get("target_reps", 0)),
        rpe=_rpe_from_rir(last.get("rir")),
    )


def _volume_advice(
    max_soreness: int, prescribed_sets: int, effective_sets: int
) -> tuple[str, int | None, str]:
    if max_soreness >= SORENESS_DELOAD:
        # `next_sets` فقط در حالت keep معنا دارد؛ در deload، ست‌ها از روی خودِ
        # برنامه یک واحد کم می‌شوند (engine.feedback_apply).
        return (
            "deload",
            None,
            f"درد عضلانی {max_soreness}/۱۰ ≥ {SORENESS_DELOAD} ← کاهش یک ست جلسهٔ بعد (بازیابی)",
        )
    # `next_sets` فقط وقتی قابل اتکاست که عضو خودش `sets_done` را گزارش کرده باشد؛
    # وگرنه None می‌ماند تا `feedback_apply` عدد ساختگی روی برنامه ننشاند (باگ ۲۰).
    explicit = prescribed_sets > 0
    return (
        "keep",
        effective_sets if explicit else None,
        f"درد عضلانی {max_soreness}/۱۰ در محدودهٔ قابل قبول ← حجم حفظ می‌شود",
    )


def process_set_feedback(*, entries: list[dict]) -> dict:
    """پردازش ست‌های ثبت‌شده ← پیشنهاد ست/جلسهٔ بعد برای هر حرکت.

    entry: {movement_id, weight, target_reps, reps_done, rir?: float, soreness?: 0..10}
    """
    if not entries:
        raise ApiError("هیچ ستی ثبت نشده — داده ناشناخته است نه صفر", code="missing_entries")

    per_movement = _group_entries(entries)

    suggestions = []
    for mid, sets in sorted(per_movement.items()):
        last = sets[-1]
        weight_rule = _weight_advice(last)
        max_soreness = max((s.get("soreness") or 0) for s in sets)
        # M48-c1 — «حجم جلسه» یعنی تعداد ست‌هایی که عضو *انجام داد*، نه تعداد
        # ردیف‌های گزارش. اگر عضو فقط ۱ ست گزارش کند، len(sets)=1 و کاهش
        # یک‌ستِ آن برنامهٔ ۳ ستی را به ۱ ست می‌رساند — یک باگ منطقی.
        # کفِ منطقی: اگر حرکتی گزارش شده، حداقل همان تعداد ست انجام شده است.
        prescribed_sets = max(
            (int(s.get("sets_done") or 0) for s in sets),
            default=0,
        )
        reported_sets = len(sets)
        effective_sets = max(prescribed_sets, reported_sets)

        volume_action, next_sets, volume_reason = _volume_advice(
            max_soreness, prescribed_sets, effective_sets
        )
        suggestions.append(
            {
                "movement_id": mid,
                "next_weight": weight_rule["next_weight"],
                "weight_action": weight_rule["action"],
                "next_sets": next_sets,
                "reported_sets": prescribed_sets or None,
                "volume_action": volume_action,
                "reason": f"{weight_rule['reason']}؛ {volume_reason}",
                "rule_version": SET_FEEDBACK_VERSION,
            }
        )
    return {
        "suggestions": suggestions,
        "reason": f"{len(entries)} ست از {len(per_movement)} حرکت پردازش شد (G1 — بدون عدد از LLM)",
        "rule_version": SET_FEEDBACK_VERSION,
    }
