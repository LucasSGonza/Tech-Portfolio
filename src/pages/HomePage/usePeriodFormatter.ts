import { useCallback } from "react";
import { useLanguage } from "@/hooks";
import type { Period } from "@/types";
import { formatPeriod } from "@/util";

/** Formata períodos no idioma atual (usado por experiências e formação). */
export const usePeriodFormatter = () => {
  const { language, t } = useLanguage();

  const formatPeriodInLanguage = useCallback(
    (period: Period) => formatPeriod(period, language, t.period.present),
    [language, t]
  );

  return { formatPeriod: formatPeriodInLanguage };
};
