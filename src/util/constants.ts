import type { SectionId } from "@/types";

export const ROUTES = {
  home: "/",
  tech: "/tech",
  projects: "/projects",
} as const;

/** Ids das seções da página única, na ordem em que aparecem; também são as âncoras (`#tech`). */
export const SECTION_IDS = {
  home: "home",
  about: "about",
  tech: "tech",
  experience: "experience",
  education: "education",
  projects: "projects",
} as const satisfies Record<SectionId, SectionId>;

export const SECTION_ORDER = [
  SECTION_IDS.home,
  SECTION_IDS.about,
  SECTION_IDS.tech,
  SECTION_IDS.experience,
  SECTION_IDS.education,
  SECTION_IDS.projects,
] as const;

export const MAIN_CONTENT_ID = "main-content";

/** A âncora da URL é entrada do visitante: só ids de seção conhecidos são aceitos. */
export const isSectionId = (value: unknown): value is SectionId =>
  typeof value === "string" && (SECTION_ORDER as readonly string[]).includes(value);
