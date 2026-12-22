import type { SvgIconComponent } from "@mui/icons-material";

export type Language = "pt-BR" | "en-US" | "es-ES";

export type ThemeMode = "dark" | "light";

export type SectionId = "home" | "about" | "tech" | "experience" | "education" | "projects";

export type SocialLinkId = "linkedin" | "github" | "email";

export interface SocialLink {
  id: SocialLinkId;
  href: string;
  icon: SvgIconComponent;
  /** Links para outros sites abrem em nova aba; o `mailto:` não. */
  isExternal: boolean;
}

export type TechnologyId =
  | "java"
  | "spring"
  | "javascript"
  | "typescript"
  | "react"
  | "node"
  | "vite"
  | "html"
  | "css"
  | "sql"
  | "git"
  | "python"
  | "kotlin"
  | "swift"
  | "mui"
  | "github"
  | "gitlab"
  | "gitflow"
  | "docker"
  | "rancher"
  | "nginx"
  | "rest"
  | "swagger"
  | "postman"
  | "sdd"
  | "oop"
  | "mvc"
  | "controller-service-repository"
  | "render-props"
  | "compound-component"
  | "provider"
  | "react-hook-form";

export interface Technology {
  id: TechnologyId;
  name: string;
  icon: SvgIconComponent;
}

export type ProjectId =
  | "stock-manager"
  | "footdle"
  | "the-impostor-game"
  | "tech-portfolio"
  | "front-end-sandbox"
  | "bot-of-legends"
  | "api-pokemon"
  | "marvel-ios-app"
  | "pokedex-ios-app"
  | "contact-list-android-app"
  | "sistema-evento";

export interface Project {
  id: ProjectId;
  name: string;
  icon: SvgIconComponent;
  repositoryUrl: string;
  demoUrl?: string;
  technologies: Technology[];
}

export interface LanguageOption {
  code: Language;
  /** Nome do idioma no próprio idioma (endônimo) — não é traduzido. */
  label: string;
}

/** Mês no formato "YYYY-MM". */
export type YearMonth = `${number}-${number}`;

export interface Period {
  start: YearMonth;
  /** `null` indica que o período está em andamento. */
  end: YearMonth | null;
}

/** Cargo pronto para exibição: textos já traduzidos e período já formatado. */
export interface ExperienceTimelineRole {
  id: string;
  title: string;
  employmentType: string;
  period: string;
  description: string;
  isCurrent: boolean;
}

export interface ExperienceTimelineCompany {
  id: string;
  name: string;
  location: string;
  roles: ExperienceTimelineRole[];
}

/** Formação pronta para exibição. */
export interface EducationItem {
  id: string;
  institution: string;
  course: string;
  period: string;
}

export type CompanyId = "softplan" | "intelbras";

export type RoleId = "softplan-full-stack" | "softplan-intern" | "intelbras-apprentice";

export type EducationId = "unisul-information-systems" | "senai-back-end-programmer";

export interface Role {
  id: RoleId;
  period: Period;
}

export interface Company {
  id: CompanyId;
  name: string;
  roles: Role[];
}

export interface Education {
  id: EducationId;
  institution: string;
  period: Period;
}
