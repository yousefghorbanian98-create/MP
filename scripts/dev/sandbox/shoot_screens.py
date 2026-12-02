"""اسکرین‌شات واقعی از اپ در حال اجرا: ورود با OTP خودِ اپ، بعد عکس از صفحه‌ها."""

from __future__ import annotations

import json
import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from cdp import Page  # noqa: E402

REPO = Path(__file__).resolve().parents[3]
BASE = os.environ.get("MP_STUDIO_URL", "http://127.0.0.1:5173")
OUT = Path(os.environ.get("MP_SCREENS_OUT", str(REPO / "evidence" / "screens")))
OUT.mkdir(parents=True, exist_ok=True)

LOGIN_JS = """
(async () => {
  const phone = "%PHONE%";
  const req = await fetch("/api/v1/auth/otp/request", {
    method: "POST", headers: {"Content-Type": "application/json"},
    body: JSON.stringify({phone})
  });
  const reqBody = await req.json();
  if (!reqBody.dev_code) return {ok: false, step: "request", body: reqBody};
  const ver = await fetch("/api/v1/auth/otp/verify", {
    method: "POST", headers: {"Content-Type": "application/json"},
    body: JSON.stringify({phone, code: reqBody.dev_code})
  });
  const pair = await ver.json();
  if (!pair.access_token) return {ok: false, step: "verify", body: pair};
  sessionStorage.setItem("mp_token", pair.access_token);
  sessionStorage.setItem("mp_refresh", pair.refresh_token);
  return {ok: true, role: pair.user ? pair.user.role : null, name: pair.user ? pair.user.full_name : null};
})()
"""


def login(page: Page, phone: str) -> dict:
    page.goto(f"{BASE}/login", settle=1.5)
    page.viewport(1440, 900)
    result = page.evaluate(LOGIN_JS.replace("%PHONE%", phone))
    return result or {"ok": False, "step": "evaluate-returned-null"}


def capture(page: Page, path: str, url: str, settle: float = 3.0, viewport=(1440, 900),
            full_page: bool = False) -> None:
    page.viewport(*viewport)
    page.goto(url, settle=settle)
    page.shot(path, full_page=full_page)
    print(f"  ✓ {path.split('/')[-1]}  ← {url}")


def main() -> int:
    page = Page()
    page.viewport(1440, 900)

    # ۱) صفحهٔ ورود، قبل از هر نشستی
    page.goto(f"{BASE}/login", settle=2.5)
    page.shot(str(OUT / "01-login.png"))
    print("  ✓ 01-login.png")

    result = login(page, "09120000001")
    print("login:", json.dumps(result, ensure_ascii=False))
    if not result.get("ok"):
        page.goto(f"{BASE}/login", settle=2)
        page.shot(str(OUT / "01b-login-error.png"))
        page.close()
        return 1

    staff_pages = [
        ("02-dashboard", "dashboard", 4.5),
        ("03-members", "members", 4.5),
        ("04-classes", "classes", 4.0),
        ("05-checkin", "checkin", 4.0),
        ("06-finance", "finance", 4.5),
        ("07-analytics", "analytics", 5.0),
        ("08-programs", "programs", 4.0),
        ("09-nutrition", "nutrition", 4.0),
        ("10-settings", "settings", 3.5),
        ("11-shop", "shop", 3.5),
    ]
    for name, page_id, settle in staff_pages:
        capture(page, str(OUT / f"{name}.png"), f"{BASE}/staff/{page_id}", settle=settle)

    # ۲) نمای عضو، موبایل (همان کاربری که در دسکتاپ بود، یک عضو واقعی)
    member = login(page, "09121000001")
    print("member login:", json.dumps(member, ensure_ascii=False))
    member_pages = [("12a-member-home", "home", 4.0), ("12b-member-today", "today", 3.5),
                    ("13-member-wallet", "wallet", 3.5), ("14-member-classes", "classes", 4.0),
                    ("15-member-payments", "payments", 3.5), ("16-member-checkin", "checkin", 3.5)]
    for name, page_id, settle in member_pages:
        url = f"{BASE}/member" if page_id == "home" else f"{BASE}/member/{page_id}"
        capture(page, str(OUT / f"{name}.png"), url, settle=settle, viewport=(390, 844, True))

    page.close()
    print("done →", OUT)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
