import AndroidIcon from "@mui/icons-material/Android";
import AppleIcon from "@mui/icons-material/Apple";
import BoltIcon from "@mui/icons-material/Bolt";
import CoffeeIcon from "@mui/icons-material/Coffee";
import CommitIcon from "@mui/icons-material/Commit";
import CssIcon from "@mui/icons-material/Css";
import CycloneIcon from "@mui/icons-material/Cyclone";
import EnergySavingsLeafIcon from "@mui/icons-material/EnergySavingsLeaf";
import GitHubIcon from "@mui/icons-material/GitHub";
import HexagonIcon from "@mui/icons-material/Hexagon";
import HtmlIcon from "@mui/icons-material/Html";
import IntegrationInstructionsIcon from "@mui/icons-material/IntegrationInstructions";
import JavascriptIcon from "@mui/icons-material/Javascript";
import StorageIcon from "@mui/icons-material/Storage";
import TerminalIcon from "@mui/icons-material/Terminal";
import WidgetsIcon from "@mui/icons-material/Widgets";
import type { Technology, TechnologyId } from "@/types";

// O Material Icons não tem as marcas das tecnologias (exceto GitHub, Android e Apple):
// os ícones são aproximações, e o nome sempre aparece ao lado.
export const TECHNOLOGY_BY_ID: Record<TechnologyId, Technology> = {
  java: { id: "java", name: "Java", icon: CoffeeIcon },
  spring: { id: "spring", name: "Spring Boot", icon: EnergySavingsLeafIcon },
  javascript: { id: "javascript", name: "JavaScript", icon: JavascriptIcon },
  typescript: { id: "typescript", name: "TypeScript", icon: IntegrationInstructionsIcon },
  react: { id: "react", name: "React", icon: CycloneIcon },
  node: { id: "node", name: "Node.js", icon: HexagonIcon },
  vite: { id: "vite", name: "Vite", icon: BoltIcon },
  html: { id: "html", name: "HTML", icon: HtmlIcon },
  css: { id: "css", name: "CSS", icon: CssIcon },
  sql: { id: "sql", name: "SQL", icon: StorageIcon },
  git: { id: "git", name: "Git", icon: CommitIcon },
  python: { id: "python", name: "Python", icon: TerminalIcon },
  kotlin: { id: "kotlin", name: "Kotlin", icon: AndroidIcon },
  swift: { id: "swift", name: "Swift", icon: AppleIcon },
  mui: { id: "mui", name: "Material UI", icon: WidgetsIcon },
  github: { id: "github", name: "GitHub", icon: GitHubIcon },
};

export const TECHNOLOGIES: Technology[] = Object.values(TECHNOLOGY_BY_ID);
