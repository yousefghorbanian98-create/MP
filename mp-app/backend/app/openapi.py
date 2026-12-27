"""OpenAPI documentation for the actual bearer guards and API error envelope."""

from __future__ import annotations

from typing import Any

_HTTP_METHODS = {"get", "post", "put", "patch", "delete", "options", "head", "trace"}
_PUBLIC_UNAUTHORIZED = {("post", "/api/v1/auth/otp/verify"), ("post", "/api/v1/auth/refresh")}

_ERROR_SCHEMA = {
    "type": "object",
    "required": ["error"],
    "properties": {
        "error": {
            "type": "object",
            "required": ["code", "message", "details"],
            "properties": {
                "code": {"type": "string"},
                "message": {"type": "string"},
                "details": {"type": "array", "items": {}},
            },
        }
    },
}


def _error_response(description: str) -> dict[str, Any]:
    return {
        "description": description,
        "content": {
            "application/json": {"schema": {"$ref": "#/components/schemas/ApiErrorEnvelope"}}
        },
    }


def document_auth_errors(schema: dict[str, Any]) -> dict[str, Any]:
    """Keep response documentation aligned with FastAPI's declared security dependencies."""
    schema.setdefault("components", {}).setdefault("schemas", {})["ApiErrorEnvelope"] = (
        _ERROR_SCHEMA
    )
    for path, path_item in schema.get("paths", {}).items():
        for method, operation in path_item.items():
            if method not in _HTTP_METHODS or not isinstance(operation, dict):
                continue
            if operation.get("security"):
                responses = operation.setdefault("responses", {})
                responses.setdefault(
                    "401", _error_response("Authentication required or credentials invalid.")
                )
                responses.setdefault(
                    "403",
                    _error_response(
                        "Permission, role or ownership denied; metrics may be disabled."
                    ),
                )
            elif (method, path) in _PUBLIC_UNAUTHORIZED:
                operation.setdefault("responses", {}).setdefault(
                    "401",
                    _error_response("The credentials supplied in the request body are invalid."),
                )
    return schema
