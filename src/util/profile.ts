import EmailIcon from "@mui/icons-material/Email";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import type { SocialLink } from "@/types";

/**
 * Dados públicos do autor, exibidos na Home. O e-mail e o LinkedIn são publicados
 * a pedido do autor. A idade é fixa e precisa ser atualizada a cada aniversário.
 */
export const PROFILE = {
  name: "Lucas Silva Gonçalves",
  adjective: "made in Brazil",
  linkedinUrl: "https://www.linkedin.com/in/lucas-silvagoncalves/",
  githubUrl: "https://github.com/LucasSGonza",
  email: "lucassilva.goncalves@hotmail.com",
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  { id: "linkedin", href: PROFILE.linkedinUrl, icon: LinkedInIcon, isExternal: true },
  { id: "github", href: PROFILE.githubUrl, icon: GitHubIcon, isExternal: true },
  { id: "email", href: `mailto:${PROFILE.email}`, icon: EmailIcon, isExternal: false },
];
