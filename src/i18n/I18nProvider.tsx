import { createContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { enUS } from "./messages/en-US";
import { ptBR } from "./messages/pt-BR";
import {
  defaultLocale,
  isSupportedLocale,
  localeStorageKey,
  type MessageKey,
  type SupportedLocale,
  type TranslationParams,
} from "./keys";

const messages: Record<SupportedLocale, Record<MessageKey, string>> = {
  "en-US": enUS,
  "pt-BR": ptBR,
};

export interface I18nContextValue {
  locale: SupportedLocale;
  setLocale: (locale: SupportedLocale) => void;
  t: (key: MessageKey, params?: TranslationParams) => string;
}

export const I18nContext = createContext<I18nContextValue | undefined>(undefined);

interface I18nProviderProps {
  children: ReactNode;
}

export function I18nProvider({ children }: I18nProviderProps) {
  const [locale, setLocaleState] = useState<SupportedLocale>(() => detectInitialLocale());

  const setLocale = (nextLocale: SupportedLocale) => {
    setLocaleState(nextLocale);
    try {
      window.localStorage.setItem(localeStorageKey, nextLocale);
    } catch {
      // Ignore storage failures; language switching still works for the current session.
    }
  };

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = messages[locale]["app.title"];
  }, [locale]);

  const value = useMemo<I18nContextValue>(() => {
    const t = (key: MessageKey, params?: TranslationParams) => {
      const template = messages[locale][key] ?? messages[defaultLocale][key] ?? key;

      if (!params) {
        return template;
      }

      return Object.entries(params).reduce((result, [name, replacement]) => {
        return result.split(`{${name}}`).join(String(replacement));
      }, template);
    };

    return { locale, setLocale, t };
  }, [locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

function detectInitialLocale(): SupportedLocale {
  const storedLocale = readStoredLocale();

  if (storedLocale && isSupportedLocale(storedLocale)) {
    return storedLocale;
  }

  const browserLocale = window.navigator.language;

  if (isSupportedLocale(browserLocale)) {
    return browserLocale;
  }

  if (browserLocale.toLowerCase().startsWith("pt")) {
    return "pt-BR";
  }

  return defaultLocale;
}

function readStoredLocale() {
  try {
    return window.localStorage.getItem(localeStorageKey);
  } catch {
    return null;
  }
}
