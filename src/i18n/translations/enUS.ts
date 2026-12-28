import type { Translation } from "./ptBR";

export const enUS: Translation = {
  meta: {
    title: "Tech Portfolio",
  },
  nav: {
    label: "Main navigation",
    home: "Home",
    about: "About",
    tech: "Technologies",
    experience: "Experience",
    education: "Education",
    projects: "Projects",
    skipToContent: "Skip to content",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
  },
  language: {
    change: "Change language",
  },
  themeMode: {
    enableLight: "Switch to light mode",
    enableDark: "Switch to dark mode",
  },
  header: {
    title: "Lucas's Tech Portfolio",
  },
  home: {
    role: "Full Stack Software Developer",
    socialLabel: "Social links and contact",
    social: {
      linkedin: "LinkedIn",
      github: "GitHub",
      email: "Send an e-mail",
    },
  },
  about: {
    title: "About",
    paragraphs: [
      "Full-stack developer with a degree in Information Systems from UNISUL, working in IT since 2023. I currently work mainly with Java (8, 17 and 21), Spring Boot, JPA and Hibernate on the back end; React, TypeScript and Vite on the front end; and relational databases such as Oracle and SQL Server, with SQL and PL/SQL scripts versioned in Liquibase.",
      "I also organize and standardize projects with GitFlow, tags and releases, take care of GitLab CI/CD pipelines, from tests to deployments, and document architecture, features and guides, adapting the approach to the audience: developers, analysts, managers or directors. In addition, I provide direct support to customers, investigating issues in their environments with IaC and Rancher. More recently, I have been defining rules, standards and tests for a secure and traceable development workflow with AI agents, based on SDD (Spec-Driven Development).",
      'Early in my career, being "full-stack" seemed like a huge challenge. Today it is how I like to work: following an idea from the screen to the database, until it reaches the people who will use it.',
    ],
  },
  tech: {
    title: "Technologies",
    intro: "Technologies I work with or have had contact with.",
    listLabel: "Technology list",
    localizedNames: { oop: "OOP" },
  },
  period: {
    present: "present",
  },
  experience: {
    title: "Experience",
    intro: "My professional journey.",
    listLabel: "Work experience list",
    currentChip: "Current",
    companies: {
      softplan: { location: "Remote" },
      intelbras: { location: "Santa Catarina, Brazil · On-site" },
    },
    roles: {
      "softplan-full-stack": {
        title: "Full-Stack Software Developer",
        employmentType: "Full-time",
        description:
          "I work as a Full-Stack Software Developer on the R&D team of the Public Management Unit, where I am responsible for the development, maintenance and support of the Cross Components projects, which are shared across the unit's products. In addition to development, I contribute to creating, maintaining and organizing the team's technical documentation for these projects. I also routinely support the product teams with enhancements, fixes and guidance, solving problems in clients' development, staging and production environments.\n\nAlthough each project involves several technologies, the main stack I work with consists of React, TypeScript and Vite on the front end; Java (8 and 17) with Spring Boot on the back end; and relational databases, especially Oracle and SQL Server, with Liquibase to organize, develop and version the scripts. Closing the end-to-end cycle, I also maintain the environments' infrastructure as code (IaC), build releases and Docker images for deployment, and adjust and improve the CI/CD pipelines of the Cross Components projects on GitLab.",
      },
      "softplan-intern": {
        title: "Software Development Intern",
        employmentType: "Internship",
        description:
          "As an IT Intern, I worked on the R&D team of the Public Management Unit (PUB), developing for the front end with React.js, Node.js, TypeScript and Vite.js, and with Java and Spring Boot for the back end, as well as helping create and organize the documentation of the projects built by the team. I also completed several technical training courses to work on full-stack Java projects (Struts, Hibernate, EJB, etc.).",
      },
      "intelbras-apprentice": {
        title: "Industrial Apprentice in Mobile Development",
        employmentType: "Part-time",
        description:
          "As an apprentice in Brazil's Young Apprentice program, I worked in Intelbras's electronic security app development department (focused on CCTV and alarms), on the Squad Apps team, where I had the opportunity to work with mobile development for iOS, using Swift, and for Android, using Kotlin. Beyond learning the languages themselves, the main study topics were: MVC and MVVM architectures, source code version control with Git and GitHub, and organizing and managing tasks based on Scrum, using Jira.",
      },
    },
  },
  education: {
    title: "Education",
    intro: "My educational background.",
    listLabel: "Education list",
    courses: {
      "unisul-information-systems": "Bachelor's Degree in Information Systems",
      "senai-back-end-programmer": "Industrial Apprenticeship – Back-end Programmer",
    },
  },
  projects: {
    title: "Projects",
    intro: "My main projects on GitHub. Select a project to see its details.",
    listLabel: "Project list",
    summaryLabel: "Summary",
    technologiesLabel: "Technologies used",
    repository: "View on GitHub",
    demo: "View live demo",
    close: "Close",
    openDetails: "View project details",
    githubCard: {
      title: "See more on GitHub",
      description: "Check out all my repositories and contributions on my profile.",
      opensInNewTab: "opens in a new tab",
    },
    summaries: {
      "stock-manager":
        "System to manage a store's product inventory in a practical way, focused on usability, which also tracks the store's cash flow. Front-end in React with TypeScript and back-end in Java with Spring Boot and JPA.",
      footdle:
        "A “guesser” web game: the challenge is to find a random player from the 2024 Brasileirão (Brazilian league) by trial and error. Front-end in React with TypeScript and back-end in Go with PostgreSQL.",
      "the-impostor-game":
        "Front-end to play “The Impostor” in a dynamic and customizable way, right in the browser.",
      "tech-portfolio":
        "This portfolio: an SPA that presents my background, technologies and projects on a single page with dark and light themes.",
      "front-end-sandbox":
        "Sandbox project to freely develop my front-end and UI/UX skills with React and TypeScript.",
      "bot-of-legends": "Chatbot developed in Python with AIML.",
      "api-pokemon":
        "Project developed during the API Development classes of the Back-End Programmer industrial apprenticeship course at SENAI São José.",
      "marvel-ios-app": "iOS app about Marvel heroes, developed in Swift with the Marvel API.",
      "pokedex-ios-app": "iOS app that simulates a Pokédex, developed in Swift with PokeAPI.",
      "contact-list-android-app":
        "Android app that simulates a contact list, developed in Kotlin.",
      "sistema-evento":
        "Independent project that simulates an event website, with ticket purchase and general information.",
    },
  },
};
