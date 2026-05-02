import type { Locale, LocalizedText } from "../types";

export const supportedLocales: Locale[] = ["tr", "en"];

export function isLocale(value?: string): value is Locale {
  return value === "tr" || value === "en";
}

export function getLocalizedText(value: LocalizedText, locale: Locale) {
  return value[locale];
}
