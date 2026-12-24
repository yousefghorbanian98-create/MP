/**
 * تم روشن antd فقط برای مسیر عضو.
 *
 * `import type` است، پس هیچ کدی از antd در باندل ورودی نمی‌آید؛ مقدار رنگ‌ها هم
 * همان توکن‌های ثابت قبلی `App.tsx` است. مصرف‌کننده‌ها فقط chunkهای تنبل عضو
 * هستند (`PhoneChangeDialog`، `DeviceSessions`) که خودشان را با
 * `AntdSurface` و همین تم می‌پیچند.
 */
export const memberAntdTheme: { token: Record<string, unknown> } = {
  token: {
    colorPrimary: "#10B981",
    colorBgContainer: "#0E1412",
    colorBgElevated: "#0E1412",
    colorText: "#F2F7F4",
    colorBorder: "rgba(16, 185, 129, 0.14)",
    borderRadius: 14,
    fontFamily: "inherit",
  },
};
