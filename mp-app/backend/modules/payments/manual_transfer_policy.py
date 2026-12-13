"""Pure policy for a future manual bank-transfer workflow.

Not connected to any API, storage or ledger.  This module only evaluates
transitions; transactional locking, authorization and bank reconciliation
must be enforced by the service that eventually calls it.
"""

from __future__ import annotations

from datetime import datetime
from enum import StrEnum


class TransferState(StrEnum):
    AWAITING_PROOF = "awaiting_proof"
    PENDING_REVIEW = "pending_review"
    REJECTED = "rejected"
    APPROVED = "approved"
    EXPIRED = "expired"
    CANCELLED = "cancelled"


class TransferAction(StrEnum):
    SUBMIT = "submit"
    APPROVE = "approve"
    REJECT = "reject"
    EXPIRE = "expire"
    CANCEL = "cancel"


class TransferPolicyError(ValueError):
    """An invalid or incomplete decision; callers must fail closed."""


def _aware(value: datetime) -> bool:
    return (
        isinstance(value, datetime) and value.tzinfo is not None and value.utcoffset() is not None
    )


def _positive_int(value: object) -> bool:
    return type(value) is int and value > 0


def _require_state(
    state: TransferState, allowed: tuple[TransferState, ...], message: str
) -> None:
    if state not in allowed:
        raise TransferPolicyError(message)


def _submit(
    state: TransferState, *, now: datetime, deadline: datetime, order_open: bool
) -> TransferState:
    _require_state(
        state,
        (TransferState.AWAITING_PROOF, TransferState.REJECTED),
        "receipt submission is not allowed in this state",
    )
    if not order_open or now >= deadline:
        raise TransferPolicyError("order closed or receipt deadline reached")
    return TransferState.PENDING_REVIEW


def _approve(
    state: TransferState,
    *,
    order_open: bool,
    bank_verified: bool,
    expected_rial: int | None,
    received_rial: int | None,
    bank_reference: str,
) -> TransferState:
    if state is not TransferState.PENDING_REVIEW or not order_open:
        raise TransferPolicyError("receipt cannot be approved")
    reference = bank_reference.strip() if isinstance(bank_reference, str) else ""
    if (
        not bank_verified
        or not _positive_int(expected_rial)
        or not _positive_int(received_rial)
        or received_rial != expected_rial
        or not reference
        or len(reference) > 80
    ):
        raise TransferPolicyError("independent bank verification is incomplete")
    return TransferState.APPROVED


def _reject(
    state: TransferState, *, order_open: bool, rejection_reason: str
) -> TransferState:
    if state is not TransferState.PENDING_REVIEW or not order_open:
        raise TransferPolicyError("receipt cannot be rejected")
    reason = rejection_reason.strip() if isinstance(rejection_reason, str) else ""
    if not reason:
        raise TransferPolicyError("rejection reason required")
    if len(reason) > 500:
        raise TransferPolicyError("rejection reason too long")
    return TransferState.REJECTED


def _expire(
    state: TransferState, *, now: datetime, deadline: datetime, order_open: bool
) -> TransferState:
    _require_state(
        state,
        (TransferState.AWAITING_PROOF, TransferState.REJECTED),
        "receipt in review or terminal state cannot expire",
    )
    if not order_open or now < deadline:
        raise TransferPolicyError("order closed or deadline not reached")
    return TransferState.EXPIRED


def _cancel(state: TransferState, *, order_open: bool) -> TransferState:
    _require_state(
        state,
        (TransferState.AWAITING_PROOF, TransferState.REJECTED),
        "receipt in review or terminal state cannot be cancelled",
    )
    if not order_open:
        raise TransferPolicyError("order already closed")
    return TransferState.CANCELLED


def next_transfer_state(
    state: TransferState,
    action: TransferAction,
    *,
    now: datetime,
    deadline: datetime,
    order_open: bool = True,
    bank_verified: bool = False,
    expected_rial: int | None = None,
    received_rial: int | None = None,
    bank_reference: str = "",
    rejection_reason: str = "",
) -> TransferState:
    """Evaluate one transition; money is never moved by this function.

    The caller supplies trusted server-side order values and a separately
    recorded authorized human bank attestation. Neither an image nor client
    input proves a bank transfer. Exact amount is mandatory: partial and excess
    payments remain for human reconciliation outside this policy.
    """
    if not isinstance(state, TransferState) or not isinstance(action, TransferAction):
        raise TransferPolicyError("invalid state or action")
    if not _aware(now) or not _aware(deadline):
        raise TransferPolicyError("timestamps must be timezone-aware")
    if type(order_open) is not bool or type(bank_verified) is not bool:
        raise TransferPolicyError("boolean inputs required")

    if action is TransferAction.SUBMIT:
        return _submit(state, now=now, deadline=deadline, order_open=order_open)
    if action is TransferAction.APPROVE:
        return _approve(
            state,
            order_open=order_open,
            bank_verified=bank_verified,
            expected_rial=expected_rial,
            received_rial=received_rial,
            bank_reference=bank_reference,
        )
    if action is TransferAction.REJECT:
        return _reject(state, order_open=order_open, rejection_reason=rejection_reason)
    if action is TransferAction.EXPIRE:
        return _expire(state, now=now, deadline=deadline, order_open=order_open)
    if action is TransferAction.CANCEL:
        return _cancel(state, order_open=order_open)
    raise TransferPolicyError("unsupported action")
