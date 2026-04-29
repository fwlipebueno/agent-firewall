import { enUS } from "./messages/en-US";

export type MessageKey = keyof typeof enUS;
export type SupportedLocale = "en-US" | "pt-BR";
export type TranslationParams = Record<string, string | number>;

export const defaultLocale: SupportedLocale = "en-US";
export const supportedLocales: SupportedLocale[] = ["en-US", "pt-BR"];
export const localeStorageKey = "agent-firewall.locale";

export function isSupportedLocale(locale: string): locale is SupportedLocale {
  return supportedLocales.includes(locale as SupportedLocale);
}
