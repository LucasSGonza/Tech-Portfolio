import type {
  CompanyId,
  EducationId,
  ProjectId,
  RoleId,
  SocialLinkId,
  TechnologyId,
} from "@/types";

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
      "Desenvolvedor full-stack, formado em Sistemas de Informação pela UNISUL e na área de TI desde 2023. Atualmente, trabalho principalmente com Java (8, 17 e 21), Spring Boot, JPA e Hibernate no back-end; React, TypeScript e Vite no front-end; e bancos relacionais, como Oracle e SQL Server, com scripts SQL e PL/SQL versionados em Liquibase.",
      "Também organizo e padronizo projetos com GitFlow, tags e releases, cuido das pipelines de CI/CD no GitLab, dos testes aos deploys, e documento arquitetura, funcionalidades e guias, adaptando a abordagem ao público: desenvolvedores, analistas, gestores ou diretores. Além disso, dou suporte direto a clientes, investigando problemas em seus ambientes com IaC e Rancher. Mais recentemente, venho definindo regras, padrões e testes para um fluxo de desenvolvimento com agentes de IA seguro e rastreável, baseado em SDD (Spec-Driven Development).",
      'No começo da carreira, ser "full-stack" me parecia um desafio enorme. Hoje é o jeito como gosto de trabalhar: acompanhar uma ideia da tela ao banco, até chegar a quem vai usar.',
    ],
  },
  tech: {
    title: "Tecnologias",
    intro: "Tecnologias com que trabalho ou já tive contato.",
    listLabel: "Lista de tecnologias",
    // Só entram aqui os nomes que mudam conforme o idioma; os demais vêm de `src/util/`.
    localizedNames: { oop: "POO" } satisfies Partial<Record<TechnologyId, string>>,
  },
  period: {
    present: "atual",
  },
  experience: {
    title: "Experiências",
    intro: "Minha trajetória profissional.",
    listLabel: "Lista de experiências profissionais",
    currentChip: "Atual",
    companies: {
      softplan: { location: "Remoto" },
      intelbras: { location: "Santa Catarina, Brasil · Presencial" },
    } satisfies Record<CompanyId, { location: string }>,
    roles: {
      "softplan-full-stack": {
        title: "Desenvolvedor de Software Full-Stack",
        employmentType: "Tempo integral",
        description:
          "Atuo como Desenvolvedor de Software Full-Stack no time de P&D da Unidade de Gestão Pública, onde sou responsável pelo desenvolvimento, manutenção e suporte dos projetos Cross Components, compartilhados entre os produtos da unidade. Além de desenvolver, contribuo para a criação, manutenção e organização da documentação técnica da equipe sobre esses projetos. Também apoio rotineiramente os times de produto com evolutivas, correções e orientações, solucionando problemas nos ambientes de desenvolvimento, homologação e produção dos clientes.\n\nEmbora cada projeto envolva diversas tecnologias, a stack principal com que trabalho é composta por React, TypeScript e Vite no front-end; Java (8 e 17) com Spring Boot no back-end; e bancos de dados relacionais, especialmente Oracle e SQL Server, com o Liquibase para organizar, desenvolver e versionar os scripts. Fechando o ciclo de ponta a ponta, também mantenho a infraestrutura dos ambientes como código (IaC), gero versões e imagens Docker para deploy e ajusto e aprimoro os pipelines de CI/CD dos projetos Cross Components no GitLab.",
      },
      "softplan-intern": {
        title: "Estagiário de Desenvolvimento",
        employmentType: "Estágio",
        description:
          "Como Estagiário de TI atuei no time de P&D, pertencente à Unidade de Gestão Pública (PUB), desenvolvendo para front-end com as linguagens React.js, Node.js, TypeScript e Vite.js, e Java com Spring boot para o back-end, além de auxiliar na criação e organização da documentação dos projetos produzidos pelo time. Além disso, realizei alguns cursos de capacitação técnica para trabalhar em projetos Java fullstack (struts, hibernate, EJB, etc).",
      },
      "intelbras-apprentice": {
        title: "Aprendiz Industrial em Desenvolvimento Mobile",
        employmentType: "Meio período",
        description:
          "Como Jovem Aprendiz, trabalhei no setor de desenvolvimento de aplicativos de segurança eletrônica (foco em CFTV e Alarmes) da Intelbras, na equipe Squad Apps onde tive a oportunidade de ter contato com desenvolvimento mobile para iOS, utilizando a linguagem Swift, e para Android, utilizando a linguagem Kotlin. Além do aprendizado das linguagens em si, os principais tópicos de estudo foram: Arquiteturas MVC e MVVM, Controle de versão de código com Git e GitHub, Organização e gestão de atividades com base no Scrum, utilizando a plataforma Jira.",
      },
    } satisfies Record<RoleId, { title: string; employmentType: string; description: string }>,
  },
  education: {
    title: "Formação Acadêmica",
    intro: "Minha trajetória de estudos.",
    listLabel: "Lista de formações acadêmicas",
    courses: {
      "unisul-information-systems": "Bacharelado em Sistemas de Informação",
      "senai-back-end-programmer": "Aprendizagem Industrial Programador Back-end",
    } satisfies Record<EducationId, string>,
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
