// src/i18n/index.ts
import { t as en } from "./en";
import { t as it } from "./it";

export function useTranslations(lang: "en" | "it") {
  return lang === "it" ? it : en;
}
