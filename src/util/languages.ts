import type { Language, LanguageOption } from "@/types";

export const DEFAULT_LANGUAGE: Language = "pt-BR";

export const LANGUAGE_OPTION_BY_CODE: Record<Language, LanguageOption> = {
  "pt-BR": { code: "pt-BR", label: "Português (Brasil)" },
  "en-US": { code: "en-US", label: "English (US)" },
  "es-ES": { code: "es-ES", label: "Español (España)" },
};

export const LANGUAGE_OPTIONS: LanguageOption[] = Object.values(LANGUAGE_OPTION_BY_CODE);

export const isLanguage = (value: unknown): value is Language =>
  typeof value === "string" && value in LANGUAGE_OPTION_BY_CODE;

/** Ordem de prioridade: preferência salva → idioma do navegador → idioma padrão. */
export const resolveInitialLanguage = (
  storedLanguage: Language | null,
  browserLanguage: string
): Language => {
  if (storedLanguage) return storedLanguage;

  const browserPrefix = browserLanguage.slice(0, 2).toLowerCase();
  const matchingOption = LANGUAGE_OPTIONS.find((option) =>
    option.code.toLowerCase().startsWith(browserPrefix)
  );

  return matchingOption?.code ?? DEFAULT_LANGUAGE;
};
