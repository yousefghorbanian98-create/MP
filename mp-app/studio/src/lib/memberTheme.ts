/**
 * تم روشن antd فقط برای مسیر عضو.
 *
 * `import type` است، پس هیچ کدی از antd در باندل ورودی نمی‌آید؛ مقدار رنگ‌ها هم
 * همان توکن‌های ثابت قبلی `App.tsx` است. مصرف‌کننده‌ها فقط chunkهای تنبل عضو
 * هستند (`PhoneChangeDialog`، `DeviceSessions`) که خودشان را با
 * `AntdSurface` و همین تم می‌پیچند.
 */
import type { ThemeConfig } from "antd";

export const memberAntdTheme: ThemeConfig = {
  token: {
    colorPrimary: "#7c3aed",
    colorBgContainer: "#ffffff",
    colorBgElevated: "#ffffff",
    colorText: "#14141a",
    colorBorder: "rgba(20, 20, 26, 0.12)",
    borderRadius: 14,
    fontFamily: "inherit",
  },
};
