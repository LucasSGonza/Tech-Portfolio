import ApiIcon from "@mui/icons-material/Api";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import ContactsIcon from "@mui/icons-material/Contacts";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import MasksIcon from "@mui/icons-material/Masks";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import ScienceIcon from "@mui/icons-material/Science";
import ShieldIcon from "@mui/icons-material/Shield";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import SportsSoccerIcon from "@mui/icons-material/SportsSoccer";
import WebAssetIcon from "@mui/icons-material/WebAsset";
import type { Project } from "@/types";
import { PROFILE } from "./profile";
import { TECHNOLOGY_BY_ID } from "./technologies";

const GITHUB_PROFILE_URL = PROFILE.githubUrl;
const GITHUB_PAGES_URL = "https://lucassgonza.github.io";
const GITHUB_URL = "https://github.com";

const {
  css,
  html,
  java,
  javascript,
  kotlin,
  mui,
  python,
  react,
  spring,
  sql,
  swift,
  typescript,
  vite,
} = TECHNOLOGY_BY_ID;

export const PROJECTS: Project[] = [
  // Front-end e back-end ficam em uma organização do GitHub: um card só, apontando para ela.
  {
    id: "stock-manager",
    name: "Stock and Cash Management",
    icon: Inventory2Icon,
    repositoryUrl: `${GITHUB_URL}/Stock-And-Cash-Management`,
    technologies: [typescript, react, vite, mui, java, spring, sql],
  },
  {
    id: "footdle",
    name: "Footdle",
    icon: SportsSoccerIcon,
    repositoryUrl: `${GITHUB_URL}/Footdle-Football-Guesser`,
    technologies: [typescript, react, vite, mui, sql],
  },
  {
    id: "the-impostor-game",
    name: "The Impostor Game",
    icon: MasksIcon,
    repositoryUrl: `${GITHUB_PROFILE_URL}/TheImpostorGame`,
    demoUrl: `${GITHUB_PAGES_URL}/TheImpostorGame/`,
    technologies: [typescript, react, vite],
  },
  {
    id: "tech-portfolio",
    name: "Tech Portfolio",
    icon: WebAssetIcon,
    repositoryUrl: `${GITHUB_PROFILE_URL}/Tech-Portfolio`,
    technologies: [typescript, react, vite, mui],
  },
  {
    id: "front-end-sandbox",
    name: "Front-End Sandbox",
    icon: ScienceIcon,
    repositoryUrl: `${GITHUB_PROFILE_URL}/FrontEndSandbox`,
    technologies: [typescript, react, vite, mui],
  },
  {
    id: "bot-of-legends",
    name: "BotOfLegends",
    icon: SmartToyIcon,
    repositoryUrl: `${GITHUB_PROFILE_URL}/BotOfLegends`,
    technologies: [python, html],
  },
  {
    id: "api-pokemon",
    name: "API Pokémon",
    icon: ApiIcon,
    repositoryUrl: `${GITHUB_PROFILE_URL}/APIPokemon`,
    demoUrl: `${GITHUB_PAGES_URL}/APIPokemon/`,
    technologies: [javascript, html, css],
  },
  {
    id: "marvel-ios-app",
    name: "Marvel iOS App",
    icon: ShieldIcon,
    repositoryUrl: `${GITHUB_PROFILE_URL}/Marvel-iOSApp`,
    technologies: [swift],
  },
  {
    id: "pokedex-ios-app",
    name: "Pokédex iOS App",
    icon: PhoneIphoneIcon,
    repositoryUrl: `${GITHUB_PROFILE_URL}/Pokedex-iOSApp`,
    technologies: [swift],
  },
  {
    id: "contact-list-android-app",
    name: "Contact List Android App",
    icon: ContactsIcon,
    repositoryUrl: `${GITHUB_PROFILE_URL}/ContactList-AndroidApp`,
    technologies: [kotlin],
  },
  {
    id: "sistema-evento",
    name: "Sistema Evento",
    icon: ConfirmationNumberIcon,
    repositoryUrl: `${GITHUB_PROFILE_URL}/SistemaEvento`,
    technologies: [java],
  },
];
