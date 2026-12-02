"""CDP driver — باز کردن صفحه، اجرای JS و گرفتن اسکرین‌شات در سندباکسِ بی‌مرورگر.

بدون Playwright: CDN باینری‌های Playwright/Chrome-for-Testing بسته است، پس Chromium از
بستهٔ npm گرفته می‌شود (نگاه کنید به install_chromium.sh) و با پروتکل خام CDP رانده می‌شود.
"""

from __future__ import annotations

import base64
import json
import time
import urllib.request

import websocket


class Page:
    def __init__(self, port: int = 9222) -> None:
        self.base = f"http://127.0.0.1:{port}"
        target = json.loads(
            urllib.request.urlopen(
                urllib.request.Request(f"{self.base}/json/new?about:blank", method="PUT"), timeout=10
            ).read()
        )
        self.target_id = target["id"]
        self.ws = websocket.create_connection(target["webSocketDebuggerUrl"], timeout=60)
        self._id = 0

    def send(self, method: str, **params):
        self._id += 1
        msg_id = self._id
        self.ws.send(json.dumps({"id": msg_id, "method": method, "params": params}))
        while True:
            message = json.loads(self.ws.recv())
            if message.get("id") == msg_id:
                if "error" in message:
                    raise RuntimeError(f"{method}: {message['error']}")
                return message.get("result", {})

    def viewport(self, width: int, height: int, mobile: bool = False, scale: int = 2) -> None:
        self.send(
            "Emulation.setDeviceMetricsOverride",
            width=width,
            height=height,
            deviceScaleFactor=scale,
            mobile=mobile,
        )

    def goto(self, url: str, settle: float = 2.0) -> None:
        self.send("Page.enable")
        self.send("Page.navigate", url=url)
        deadline = time.time() + 40
        while time.time() < deadline:
            state = self.evaluate("document.readyState")
            if state == "complete":
                break
            time.sleep(0.3)
        time.sleep(settle)

    def evaluate(self, expression: str):
        result = self.send(
            "Runtime.evaluate",
            expression=expression,
            awaitPromise=True,
            returnByValue=True,
        )
        return result.get("result", {}).get("value")

    def shot(self, path: str, full_page: bool = False) -> str:
        if full_page:
            metrics = self.send("Page.getLayoutMetrics")["cssContentSize"]
            self.send(
                "Emulation.setDeviceMetricsOverride",
                width=int(metrics["width"]),
                height=int(metrics["height"]),
                deviceScaleFactor=2,
                mobile=False,
            )
            time.sleep(0.6)
        data = self.send("Page.captureScreenshot", format="png", captureBeyondViewport=full_page)
        with open(path, "wb") as handle:
            handle.write(base64.b64decode(data["data"]))
        return path

    def close(self) -> None:
        try:
            self.ws.close()
            urllib.request.urlopen(f"{self.base}/json/close/{self.target_id}", timeout=5).read()
        except Exception:
            pass
