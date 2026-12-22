import type { Language, Period, YearMonth } from "@/types";

const YEAR_MONTH_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;

/** "2025-04" → "abr. de 2025" (no idioma pedido). Um valor inválido é devolvido como está. */
const formatYearMonth = (value: YearMonth, locale: Language): string => {
  if (!YEAR_MONTH_PATTERN.test(value)) return value;

  const [year, month] = value.split("-").map(Number);
  // Data em hora local: interpretar a string ISO como UTC poderia voltar um mês.
  const date = new Date(year, month - 1, 1);

  return new Intl.DateTimeFormat(locale, { month: "short", year: "numeric" }).format(date);
};

export const formatPeriod = (period: Period, locale: Language, presentLabel: string): string => {
  const start = formatYearMonth(period.start, locale);
  const end = period.end === null ? presentLabel : formatYearMonth(period.end, locale);

  return `${start} – ${end}`;
};
