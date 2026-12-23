import type { Translation } from "./ptBR";

export const esES: Translation = {
  meta: {
    title: "Portafolio técnico de Lucas",
  },
  nav: {
    label: "Navegación principal",
    home: "Inicio",
    about: "Sobre mí",
    tech: "Tecnologías",
    experience: "Experiencia",
    education: "Formación",
    projects: "Proyectos",
    skipToContent: "Saltar al contenido",
    openMenu: "Abrir menú de navegación",
    closeMenu: "Cerrar menú de navegación",
  },
  language: {
    change: "Cambiar idioma",
  },
  themeMode: {
    enableLight: "Activar modo claro",
    enableDark: "Activar modo oscuro",
  },
  header: {
    title: "Portafolio técnico de Lucas",
  },
  home: {
    role: "Desarrollador de Software Full Stack",
    socialLabel: "Redes sociales y contacto",
    social: {
      linkedin: "LinkedIn",
      github: "GitHub",
      email: "Enviar correo",
    },
  },
  about: {
    title: "Sobre mí",
    paragraphs: [
      "Desarrollador full-stack con más de 2 años en Softplan, responsable del desarrollo, el mantenimiento y el soporte de los Cross Components compartidos (Java/Spring Boot y React/TypeScript), utilizados por todos los productos de una unidad de gestión pública. Experiencia práctica con autenticación (Keycloak), Oracle y SQL Server con Liquibase, CI/CD en GitLab y Docker, además de soporte al cliente de principio a fin. Inglés: B2 (intermedio alto), con sólida lectura y escritura técnicas.",
    ],
  },
  tech: {
    title: "Tecnologías",
    intro: "Tecnologías con las que trabajo o he tenido contacto.",
    listLabel: "Lista de tecnologías",
    localizedNames: { oop: "POO" },
  },
  period: {
    present: "actualidad",
  },
  experience: {
    title: "Experiencia",
    intro: "Mi trayectoria profesional.",
    listLabel: "Lista de experiencias profesionales",
    currentChip: "Actual",
    companies: {
      softplan: { location: "Remoto" },
      intelbras: { location: "Santa Catarina, Brasil · Presencial" },
    },
    roles: {
      "softplan-full-stack": {
        title: "Desarrollador de Software Full-Stack",
        employmentType: "Jornada completa",
        description:
          "Trabajo como Desarrollador de Software Full-Stack en el equipo de I+D de la Unidad de Gestión Pública, donde soy responsable del desarrollo, el mantenimiento y el soporte de los proyectos Cross Components, compartidos entre los productos de la unidad. Además de desarrollar, contribuyo a la creación, el mantenimiento y la organización de la documentación técnica del equipo sobre estos proyectos. También apoyo de forma habitual a los equipos de producto con mejoras evolutivas, correcciones y orientación, resolviendo problemas en los entornos de desarrollo, preproducción y producción de los clientes.\n\nAunque cada proyecto involucra diversas tecnologías, el stack principal con el que trabajo está compuesto por React, TypeScript y Vite en el front-end; Java (8 y 17) con Spring Boot en el back-end; y bases de datos relacionales, especialmente Oracle y SQL Server, con Liquibase para organizar, desarrollar y versionar los scripts. Cerrando el ciclo de principio a fin, también mantengo la infraestructura de los entornos como código (IaC), genero versiones e imágenes Docker para el despliegue y ajusto y mejoro los pipelines de CI/CD de los proyectos Cross Components en GitLab.",
      },
      "softplan-intern": {
        title: "Becario de Desarrollo",
        employmentType: "Prácticas",
        description:
          "Como Becario de TI, trabajé en el equipo de I+D de la Unidad de Gestión Pública (PUB), desarrollando para el front-end con React.js, Node.js, TypeScript y Vite.js, y con Java y Spring Boot para el back-end, además de ayudar en la creación y organización de la documentación de los proyectos desarrollados por el equipo. Asimismo, realicé varios cursos de capacitación técnica para trabajar en proyectos Java full-stack (Struts, Hibernate, EJB, etc.).",
      },
      "intelbras-apprentice": {
        title: "Aprendiz Industrial en Desarrollo Móvil",
        employmentType: "Media jornada",
        description:
          "Como Joven Aprendiz, trabajé en el departamento de desarrollo de aplicaciones de seguridad electrónica (enfocadas en CCTV y alarmas) de Intelbras, en el equipo Squad Apps, donde tuve la oportunidad de trabajar con desarrollo móvil para iOS, usando el lenguaje Swift, y para Android, usando el lenguaje Kotlin. Además del aprendizaje de los lenguajes en sí, los principales temas de estudio fueron: arquitecturas MVC y MVVM, control de versiones de código con Git y GitHub, y organización y gestión de actividades basadas en Scrum, utilizando la plataforma Jira.",
      },
    },
  },
  education: {
    title: "Formación académica",
    intro: "Mi trayectoria de estudios.",
    listLabel: "Lista de formaciones académicas",
    courses: {
      "unisul-information-systems": "Grado en Sistemas de Información",
      "senai-back-end-programmer": "Aprendizaje Industrial – Programador Back-end",
    },
  },
  projects: {
    title: "Proyectos",
    intro: "Mis principales proyectos en GitHub. Selecciona un proyecto para ver los detalles.",
    listLabel: "Lista de proyectos",
    summaryLabel: "Resumen",
    technologiesLabel: "Tecnologías utilizadas",
    repository: "Ver en GitHub",
    demo: "Ver demostración",
    close: "Cerrar",
    openDetails: "Ver detalles del proyecto",
    githubCard: {
      title: "Ver más en GitHub",
      description: "Consulta todos mis repositorios y contribuciones en mi perfil.",
      opensInNewTab: "se abre en una pestaña nueva",
    },
    summaries: {
      "stock-manager":
        "Sistema para gestionar el inventario de productos de una tienda de forma práctica, centrado en la usabilidad, que también permite controlar el flujo de caja. Front-end en React con TypeScript y back-end en Java con Spring Boot y JPA.",
      footdle:
        "Juego web estilo “guesser”: el reto es adivinar un jugador aleatorio del Brasileirão 2024 (liga brasileña) por ensayo y error. Front-end en React con TypeScript y back-end en Go con PostgreSQL.",
      "the-impostor-game":
        "Front-end para jugar a “El Impostor” de forma dinámica y personalizada, directamente en el navegador.",
      "tech-portfolio":
        "Este portafolio: una SPA para presentar mi trayectoria, mis tecnologías y mis proyectos en una sola página, con tema oscuro y claro.",
      "front-end-sandbox":
        "Proyecto sandbox para desarrollar libremente mis habilidades de front-end y UI/UX con React y TypeScript.",
      "bot-of-legends": "Chatbot desarrollado en Python con AIML.",
      "api-pokemon":
        "Proyecto desarrollado en las clases de Desarrollo de APIs del curso Aprendiz Industrial Programador Back-End del SENAI de São José.",
      "marvel-ios-app":
        "Aplicación iOS sobre héroes de Marvel, desarrollada en Swift con la Marvel API.",
      "pokedex-ios-app":
        "Aplicación iOS que simula una Pokédex, desarrollada en Swift con la PokeAPI.",
      "contact-list-android-app":
        "Aplicación Android que simula una lista de contactos, desarrollada en Kotlin.",
      "sistema-evento":
        "Proyecto independiente que simula el sitio web de un evento, con compra de entradas e información general.",
    },
  },
};
