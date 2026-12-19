// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export const locales = ["en", "zh-TW"] as const;
export type Locale = (typeof locales)[number];

export const localeLabels: Record<Locale, string> = {
  en: "English",
  "zh-TW": "繁體中文",
};
