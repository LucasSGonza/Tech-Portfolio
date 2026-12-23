import type { Education } from "@/types";

/** Formações, da mais recente para a mais antiga. Os nomes dos cursos ficam em `src/i18n/`. */
export const EDUCATION: Education[] = [
  {
    id: "unisul-information-systems",
    institution: "Universidade do Sul de Santa Catarina",
    period: { start: "2021-08", end: "2025-06" },
  },
  {
    id: "senai-back-end-programmer",
    institution: "SENAI/SC - Serviço Nacional de Aprendizagem Industrial",
    period: { start: "2023-02", end: "2023-12" },
  },
];
