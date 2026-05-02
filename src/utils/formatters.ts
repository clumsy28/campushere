import type { Locale } from "../types";

function toIntlLocale(locale: Locale) {
  return locale === "tr" ? "tr-TR" : "en-US";
}

export function formatCurrency(amount: number, locale: Locale) {
  return new Intl.NumberFormat(toIntlLocale(locale), {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(value: string, locale: Locale) {
  return new Intl.DateTimeFormat(toIntlLocale(locale), {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function formatDateTime(value: string, locale: Locale) {
  return new Intl.DateTimeFormat(toIntlLocale(locale), {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}
