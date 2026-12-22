import AccountTreeIcon from "@mui/icons-material/AccountTree";
import AndroidIcon from "@mui/icons-material/Android";
import ApiIcon from "@mui/icons-material/Api";
import AppleIcon from "@mui/icons-material/Apple";
import AssignmentIcon from "@mui/icons-material/Assignment";
import BoltIcon from "@mui/icons-material/Bolt";
import CategoryIcon from "@mui/icons-material/Category";
import CoffeeIcon from "@mui/icons-material/Coffee";
import CommitIcon from "@mui/icons-material/Commit";
import CssIcon from "@mui/icons-material/Css";
import CycloneIcon from "@mui/icons-material/Cyclone";
import DataObjectIcon from "@mui/icons-material/DataObject";
import DnsIcon from "@mui/icons-material/Dns";
import EnergySavingsLeafIcon from "@mui/icons-material/EnergySavingsLeaf";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import GitHubIcon from "@mui/icons-material/GitHub";
import HexagonIcon from "@mui/icons-material/Hexagon";
import HtmlIcon from "@mui/icons-material/Html";
import HubIcon from "@mui/icons-material/Hub";
import InputIcon from "@mui/icons-material/Input";
import IntegrationInstructionsIcon from "@mui/icons-material/IntegrationInstructions";
import JavascriptIcon from "@mui/icons-material/Javascript";
import LayersIcon from "@mui/icons-material/Layers";
import MergeTypeIcon from "@mui/icons-material/MergeType";
import SendIcon from "@mui/icons-material/Send";
import SettingsEthernetIcon from "@mui/icons-material/SettingsEthernet";
import StorageIcon from "@mui/icons-material/Storage";
import TerminalIcon from "@mui/icons-material/Terminal";
import ViewInArIcon from "@mui/icons-material/ViewInAr";
import ViewModuleIcon from "@mui/icons-material/ViewModule";
import ViewQuiltIcon from "@mui/icons-material/ViewQuilt";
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
  gitlab: { id: "gitlab", name: "GitLab", icon: MergeTypeIcon },
  gitflow: { id: "gitflow", name: "Gitflow", icon: AccountTreeIcon },
  docker: { id: "docker", name: "Docker", icon: ViewInArIcon },
  rancher: { id: "rancher", name: "Rancher", icon: DnsIcon },
  nginx: { id: "nginx", name: "Nginx", icon: SettingsEthernetIcon },
  rest: { id: "rest", name: "REST APIs", icon: ApiIcon },
  swagger: { id: "swagger", name: "Swagger", icon: DataObjectIcon },
  postman: { id: "postman", name: "Postman", icon: SendIcon },
  sdd: { id: "sdd", name: "SDD (Spec-Driven Development)", icon: FactCheckIcon },
  oop: { id: "oop", name: "POO", icon: CategoryIcon },
  mvc: { id: "mvc", name: "MVC (Model-View-Controller)", icon: ViewQuiltIcon },
  "controller-service-repository": { id: "controller-service-repository", name: "Controller–Service–Repository", icon: LayersIcon },
  "render-props": { id: "render-props", name: "Render Props Pattern", icon: InputIcon },
  "compound-component": { id: "compound-component", name: "Compound Component Pattern", icon: ViewModuleIcon },
  provider: { id: "provider", name: "Provider Pattern", icon: HubIcon },
  "react-hook-form": { id: "react-hook-form", name: "React Hook Form", icon: AssignmentIcon },
};

export const TECHNOLOGIES: Technology[] = Object.values(TECHNOLOGY_BY_ID);
