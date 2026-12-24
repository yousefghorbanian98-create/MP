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
    colorPrimary: "#BCF053",
    colorBgContainer: "#091015",
    colorBgElevated: "#091015",
    colorText: "#EBEFF2",
    colorBorder: "rgba(188, 240, 83, 0.14)",
    borderRadius: 14,
    fontFamily: "inherit",
  },
};
