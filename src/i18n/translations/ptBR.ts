import type { ProjectId, SocialLinkId, TechnologyId } from "@/types";

export const ptBR = {
  meta: {
    title: "Portfólio técnico do Lucas",
  },
  nav: {
    label: "Navegação principal",
    home: "Início",
    about: "Sobre",
    tech: "Tecnologias",
    experience: "Experiências",
    education: "Formação",
    projects: "Projetos",
    skipToContent: "Pular para o conteúdo",
    openMenu: "Abrir menu de navegação",
    closeMenu: "Fechar menu de navegação",
  },
  language: {
    change: "Alterar idioma",
  },
  themeMode: {
    enableLight: "Ativar modo claro",
    enableDark: "Ativar modo escuro",
  },
  header: {
    title: "Portfólio técnico do Lucas",
  },
  home: {
    role: "Desenvolvedor de Software Full Stack",
    socialLabel: "Redes sociais e contato",
    social: {
      linkedin: "LinkedIn",
      github: "GitHub",
      email: "Enviar e-mail",
    } satisfies Record<SocialLinkId, string>,
  },
  about: {
    title: "Sobre",
    paragraphs: [
      "Desenvolvedor full-stack com mais de 2 anos na Softplan, responsável pelo desenvolvimento, manutenção e suporte dos Cross Components compartilhados (Java/Spring Boot e React/TypeScript), usados por todos os produtos de uma unidade de gestão pública. Experiência prática com autenticação (Keycloak), Oracle e SQL Server com Liquibase, CI/CD no GitLab e Docker, além de suporte ao cliente de ponta a ponta. Inglês: B2 (intermediário avançado), com ótima leitura e escrita técnicas.",
    ],
  },
  tech: {
    title: "Tecnologias",
    intro: "Tecnologias com que trabalho ou já tive contato.",
    listLabel: "Lista de tecnologias",
    // Só entram aqui os nomes que mudam conforme o idioma; os demais vêm de `src/util/`.
    localizedNames: { oop: "POO" } satisfies Partial<Record<TechnologyId, string>>,
  },
  projects: {
    title: "Projetos",
    intro: "Meus principais projetos no GitHub. Selecione um projeto para ver os detalhes.",
    listLabel: "Lista de projetos",
    summaryLabel: "Resumo",
    technologiesLabel: "Tecnologias utilizadas",
    repository: "Ver no GitHub",
    demo: "Ver demonstração",
    close: "Fechar",
    openDetails: "Ver detalhes do projeto",
    githubCard: {
      title: "Ver mais no GitHub",
      description: "Confira todos os meus repositórios e contribuições no meu perfil.",
      opensInNewTab: "abre em nova aba",
    },
    summaries: {
      "stock-manager":
        "Sistema para gerenciar o estoque de produtos de uma loja de forma prática, com foco em usabilidade, e acompanhar o fluxo de caixa. Front-end em React com TypeScript e back-end em Java com Spring Boot e JPA.",
      footdle:
        "Jogo web no estilo “guesser”: o desafio é adivinhar um jogador aleatório do Brasileirão 2024 por tentativa e erro. Front-end em React com TypeScript e back-end em Go com PostgreSQL.",
      "the-impostor-game":
        "Front-end para jogar “O Impostor” de forma dinâmica e customizada, direto no navegador.",
      "tech-portfolio":
        "Este portfólio: uma SPA para apresentar minha trajetória, minhas tecnologias e meus projetos, em uma página única com tema escuro e claro.",
      "front-end-sandbox":
        "Projeto sandbox para desenvolver livremente minhas habilidades de front-end e UI/UX com React e TypeScript.",
      "bot-of-legends": "Chatbot desenvolvido em Python com AIML.",
      "api-pokemon":
        "Projeto desenvolvido nas aulas de Desenvolvimento de APIs do curso Aprendiz Industrial Programador Back-End do SENAI de São José.",
      "marvel-ios-app":
        "Aplicativo iOS sobre heróis da Marvel, desenvolvido em Swift com a Marvel API.",
      "pokedex-ios-app":
        "Aplicativo iOS que simula uma Pokédex, desenvolvido em Swift com a PokeAPI.",
      "contact-list-android-app":
        "Aplicativo Android que simula uma lista de contatos, desenvolvido em Kotlin.",
      "sistema-evento":
        "Projeto autônomo que simula o site de um evento, com compra de ingressos e informações gerais.",
    } satisfies Record<ProjectId, string>,
  },
};

export type Translation = typeof ptBR;
