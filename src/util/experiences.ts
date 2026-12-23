import type { Company } from "@/types";

/** Empresas e cargos, do mais recente para o mais antigo. Os textos ficam em `src/i18n/`. */
export const COMPANIES: Company[] = [
  {
    id: "softplan",
    name: "Softplan",
    roles: [
      { id: "softplan-full-stack", period: { start: "2025-04", end: null } },
      { id: "softplan-intern", period: { start: "2024-03", end: "2025-04" } },
    ],
  },
  {
    id: "intelbras",
    name: "Intelbras",
    roles: [{ id: "intelbras-apprentice", period: { start: "2023-02", end: "2024-03" } }],
  },
];
