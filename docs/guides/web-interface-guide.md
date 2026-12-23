---
description: Guia de interface — identidade visual (tokens), responsividade mobile-first, estados de interface, acessibilidade (WCAG 2.1 AA), imagens e checklist visual.
---

# Web Interface Guide

Orientações visuais e de experiência para qualquer elemento de interface. A seção **Identidade Visual** é específica deste projeto; as demais seções valem sempre.

## Visão Geral

Portfólio pessoal em **uma página única de rolagem**, no estilo de sites de documentação modernos: fundo neutro, tipografia forte, seções com ritmo vertical generoso, cards com borda sutil e microinterações discretas. A página (`HomePage`) tem um header fixo, o hero, cinco seções de conteúdo e o rodapé. As seções aparecem nesta ordem: Início (`#home`), Sobre (`#about`), Tecnologias (`#tech`), Experiências (`#experience`), Formação Acadêmica (`#education`) e Projetos (`#projects`).

- **Header fixo** (`SiteHeader`): `position: sticky`, 64px de altura, fundo semitransparente com `backdrop-filter: blur()` e borda inferior sutil; ganha sombra leve depois que a página rola. À esquerda, o rótulo do portfólio (link para `#home`); no centro (`lg+`), os links-âncora Início/Sobre/Tecnologias/Experiências/Formação/Projetos, com a seção visível sublinhada (2px na cor de acento, `aria-current="true"`); à direita, o seletor de idioma, o botão de tema e, abaixo de `lg`, o botão do menu (`MobileNavMenu`). O colapso é em `lg` porque os seis links e o rótulo não cabem em 900px. O primeiro elemento focável é o link "pular para o conteúdo", visível só no foco.
- **Hero** (`HeroSection`, `#home`): o cargo como *eyebrow* (`home.role`), o nome do autor (`h1`), o subtítulo fixo (`PROFILE.adjective`) e os links sociais (`SocialLinks`), com um brilho radial do acento (~16% de opacidade) que aparece em 0,9s.
- **Seções de conteúdo** (`ContentSection`): cabeçalho centralizado (título `h2` + introdução opcional, até 680px) e, abaixo, o conteúdo:
  - **Sobre:** `AboutCard`, um único card (até 680px) com os parágrafos; não tem introdução.
  - **Tecnologias:** lista flexível de `TechCard` (flexbox com `flexWrap: "wrap"`, sem número fixo de colunas). Cada item usa `flex: "1 1 auto"`: parte da largura do próprio conteúdo e cresce para preencher a linha, o que evita que nomes longos quebrem e aumentem a altura da linha inteira. Como a sobra é dividida por linha, os cards da última linha podem ficar mais largos que os demais; é intencional.
  - **Experiências:** `ExperienceTimeline`, um card por empresa (nome e local) com os cargos em uma linha do tempo vertical, feita só com `@mui/material`: cada cargo tem marcador (e, exceto o último de cada empresa, uma linha até o próximo), título, vínculo, período, descrição e, no cargo atual, o chip "Atual".
  - **Formação Acadêmica:** grade de `EducationCard` (1/2 colunas em `xs`/`md`).
  - **Projetos:** grade de `ProjectCard` (1/2/3 colunas em `xs`/`md`/`lg`; o card inteiro é um botão que abre o `ProjectDialog`). Abaixo da grade, fora da lista de projetos e com a largura total da seção, fica o `GitHubProfileCard`: um link (`a`) para o perfil, com `target="_blank"` e `rel="noopener noreferrer"`, cujo nome acessível avisa que abre em nova aba.
- **Rodapé** (`SiteFooter`): `© <ano> <nome>` e os links sociais só com ícones.

O conteúdo tem largura máxima de 1080px; o header, de 1440px. As seções têm `scroll-margin-top` igual à altura do header, e o `html` rola com `scroll-behavior: smooth` (salto imediato com `prefers-reduced-motion`). A seção ativa vem do hook `useActiveSection` (IntersectionObserver). Há dois temas: **escuro** (padrão, `#191919`) e **claro** (`#F7F5EF`), alternados pelo visitante.

- **Onde os tokens estão definidos no código:** `createAppTheme(mode)` em `src/theme/theme.ts`, aplicado pelo `ThemeModeProvider` (`ThemeProvider` + `CssBaseline`). O tema usa `cssVariables: true`, então os tokens também existem como `--mui-palette-*` para o CSS global (`src/css/index.css`: fundo do `html`, `::selection`, barra de rolagem). Para mudar um token, altere o tema — nunca o componente.

> Se o design de referência divergir deste documento, pergunte antes de implementar.

## Identidade Visual

### Cores

| Token | Escuro (padrão) | Claro | Uso |
|---|---|---|---|
| `background.default` | `#191919` | `#F7F5EF` | Fundo da página e do header (a 80%) |
| `background.paper` | `#222222` | `#FFFFFF` | Cards |
| `background.elevated` | `#2B2B2B` | `#EDEAE1` | Diálogo, menus, link "pular para o conteúdo" |
| `text.primary` | `#EDEDED` | `#191919` | Texto principal; fundo dos tooltips (com texto em `background.default`) |
| `text.secondary` | `#B4B4B4` | `#55524B` | Texto de apoio, links do header, chips |
| `primary.main` | `#7CB7FF` | `#1D5FBF` | Acento: eyebrow, ícones, seção ativa, foco, hover dos cards, marcador da linha do tempo e chip "Atual" |
| `divider` / `border.main` | `#737373` | `#86827A` | Bordas de controles (botões com contorno) e linha da linha do tempo — 3:1 |
| `border.muted` | `rgba(255,255,255,0.10)` | `rgba(25,25,25,0.12)` | Bordas decorativas (cards, header, rodapé, chips) |
| `solidButton.main` / `.hover` | `#2F6FD1` / `#285FB3` | `#1D5FBF` / `#174C99` | Botão sólido (`variant="contained"`), sempre com texto `#FFFFFF` |
| error / warning / success | Padrões do MUI | Padrões do MUI | Feedback de estado |

- `background.elevated`, `border.*` e `solidButton.*` estendem a paleta do MUI (module augmentation em `theme.ts`) e são usados no `sx` como qualquer outro (`borderColor: "border.muted"`).
- O botão sólido não usa `primary.main` porque o acento claro do modo escuro não dá contraste com texto branco.
- Contrastes WCAG 2.1 (sobre `background.default` / `paper` / `elevated`), escuro: `text.primary` 15.02 / 13.59 / 12.09; `text.secondary` 8.48 / 7.67 / 6.83; `primary.main` 8.43 / 7.63 / 6.79; `border.main` 3.71 / 3.36. Claro: `text.primary` 16.13 / 17.58 / 14.62; `text.secondary` 7.15 / 7.79 / 6.48; `primary.main` 5.60 / 6.10 / 5.07; `border.main` 3.51 / 3.83. Botão sólido: 4.87 (escuro) e 6.10 (claro); tooltip 15.02 / 16.13.
- `border.muted` é decorativa: nenhum card depende dela para ser percebido (o texto e o fundo já o delimitam).
- **Sempre valide os dois temas** ao criar ou alterar qualquer elemento visual: contraste AA e legibilidade no escuro e no claro.

### Tipografia

- **Fontes:** **Inter** (400/600/800) para texto e títulos; **JetBrains Mono** (400/600) para eyebrows (`variant="overline"`), chips e o rótulo do header (variante própria `mono`).
- **Como as fontes são carregadas:** Google Fonts, por `<link>` no `index.html`. Adicionar outra fonte exige aprovação.
- **Escala tipográfica** (no tema): `h1` `clamp(2.4rem, 6vw, 4.25rem)`, peso 800, `letter-spacing: -0.035em` (só o nome do autor no hero); `h2` `clamp(1.9rem, 4vw, 2.75rem)`, peso 800 (títulos de seção); `h3` 1.125rem, peso 600 (empresa na linha do tempo, curso no `EducationCard`, nome nos cards de projeto e do GitHub); o cargo na linha do tempo é um `h4` com a variante `body1` em peso 600; `subtitle1` 1.125rem para introduções, em `text.secondary`; `overline` 0.75rem, `letter-spacing: 0.12em`, maiúsculas. Botões em peso 600, sem caixa alta.
- **Hierarquia:** um único `h1` (o nome do autor); as seções usam `h2`; dentro delas, `h3` (empresa, curso) e `h4` (cargo, abaixo da empresa). Dentro de um `button` ou de um link em formato de card (cards de projeto e do GitHub) os textos são `span`, sem título semântico.

### Espaçamento, bordas e sombras

- **Unidade base de espaçamento:** 8px (`theme.spacing` padrão do MUI — use `p: 2`, `gap: 3` etc.). Seções com `pt` de 80px (`xs`) e 112px (`md+`).
- **Border-radius:** 6px em controles (`shape.borderRadius`, botões e chips), 10px em cards e menus e 15px no diálogo (definidos nos `styleOverrides` do tema).
- **Bordas:** 1px. Cards usam `border.muted` e trocam para `primary.main` no hover (transição de 150ms); botões com contorno usam `border.main`.
- **Sombras:** o header ganha `boxShadow: 3` ao rolar; botões não têm elevação (`disableElevation`). O `Paper` não recebe o clareamento por elevação do modo escuro (`backgroundImage: none` no tema).
- **Medidas de layout:** `theme.layout` (`headerHeight` 64, `headerMaxWidth` 1440, `contentMaxWidth` 1080, `sectionHeaderMaxWidth` 680), lidas no `sx` por função: `maxWidth: (theme) => theme.layout.contentMaxWidth`.

### Ícones

- **Biblioteca única:** `@mui/icons-material`, importado **por caminho** (`import HomeIcon from "@mui/icons-material/Home"`) para manter o dev server rápido. Nos dados (`src/util/`), o ícone é o próprio componente (`SvgIconComponent`); quem renderiza é o componente de UI.
- **Tecnologias e projetos:** o Material Icons não tem as marcas das tecnologias (exceto GitHub, LinkedIn, Android e Apple), então os ícones são aproximações genéricas (ex.: React → `Cyclone`, Java → `Coffee`); o nome sempre aparece ao lado, e o ícone é decorativo (`aria-hidden`, padrão do `SvgIcon`). **Não** use ícones que remetam a franquias (ex.: `CatchingPokemon`).
- **Idioma:** o botão usa `Translate`; o menu lista só o nome de cada idioma no próprio idioma (endônimo).
- **Controles utilitários:** `Menu`, `Close`, `LightMode`, `DarkMode`; o menu mobile mostra um ícone ao lado de cada link: `Home` (Início), `Person` (Sobre), `Computer` (Tecnologias), `Work` (Experiências), `School` (Formação) e `MenuBook` (Projetos).
- **Ícone em destaque nos cards:** use o componente `IconBox` (prop `icon: SvgIconComponent`): quadrado de 44px com fundo `alpha(primary.main, 0.12)` e ícone em `primary.main`. É sempre um `span`, para caber dentro de `button` e `a`. Usado por `ProjectCard`, `EducationCard` e `GitHubProfileCard`; não recrie o estilo no card.

### Regras de identidade

- **NUNCA** use cores, fontes, espaçamentos ou sombras soltos no componente (hex e px "mágicos") — use os tokens do local indicado em "Visão Geral". Se faltar um token, proponha a criação em vez de inventar um valor.
- Não introduza novas fontes, paletas ou bibliotecas de ícones sem aprovação.

## Responsividade (Mobile-first)

- Escreva os estilos base para telas pequenas (~360px) e acrescente ajustes para telas maiores com breakpoints de largura **mínima**.
- **Breakpoints:** padrões do MUI — `xs` 0px, `sm` 600px, `md` 900px, `lg` 1200px, `xl` 1536px (ex.: `sx={{ flexDirection: { xs: "column", md: "row" } }}`).
- Nenhuma tela pode ter rolagem horizontal a partir de 320px de largura.
- Prefira unidades relativas (`rem`, `%`, `fr`) e layouts flexíveis (flexbox/grid); evite larguras fixas em px para contêineres.
- Valide em pelo menos três larguras: 360px, 768px e 1280px.

## Estados de Interface

Toda tela ou componente que depende de dados assíncronos trata os quatro estados:

| Estado | O que exibir |
|---|---|
| Carregando | Skeleton ou indicador com texto acessível (`role="status"`) |
| Erro | Mensagem amigável, sem detalhes técnicos, com ação de "tentar novamente" quando possível (`role="alert"`) |
| Vazio | Mensagem explicando a ausência de dados e, se houver, a próxima ação |
| Sucesso | O conteúdo |

- Botões que disparam requisições ficam desabilitados e indicam progresso enquanto aguardam resposta.
- Ações destrutivas pedem confirmação (ver `security.md`).

## Acessibilidade (WCAG 2.1 AA)

- **HTML semântico:** `header`, `nav`, `main`, `section`, `footer`; `button` para ações e `a` para navegação. **NUNCA** `div`/`span` clicável.
- **Um `<h1>` por página** e hierarquia de títulos sem pular níveis.
- **Imagens:** `alt` descritivo; imagens decorativas com `alt=""`.
- **Formulários:** todo campo tem `<label>` associado (ou `aria-label`); mensagens de erro são textuais e ligadas ao campo (`aria-describedby`).
- **Contraste mínimo:** 4.5:1 para texto normal; 3:1 para texto grande e elementos gráficos de interface.
- **Teclado:** tudo que é clicável é alcançável por `Tab` e acionável por `Enter`/`Espaço`; o foco é sempre visível (não remova `outline` sem substituto).
- **Área de toque** mínima de 44×44px em elementos interativos.
- Botões só com ícone têm `aria-label`.
- Não transmita informação **apenas** por cor — acompanhe com texto ou ícone.
- Respeite `prefers-reduced-motion` em animações. O tema já zera a duração de todas as transições e animações (inclusive as do MUI) quando o visitante pede menos movimento; não crie animação que dependa de JavaScript para avançar.
- O `<html>` declara o idioma do conteúdo (`lang`) e cada página tem um `<title>` significativo.

## Imagens e Assets

- Importe imagens de `src/assets/` pelo sistema de módulos (`import photo from "@/assets/images/photo.webp"`) — **NUNCA** use strings como `"src/assets/..."`, que quebram no build de produção.
- Arquivos que precisam de URL fixa (favicon, `robots.txt`) ficam em `public/` e são referenciados a partir da raiz (`/favicon.svg`).
- Prefira SVG para ícones e ilustrações e formatos modernos (WebP/AVIF) para fotos; defina `width`/`height` para evitar deslocamento de layout.

## Checklist de UI

- [ ] Apenas tokens de cor, tipografia e espaçamento definidos
- [ ] Funciona a partir de 320px sem rolagem horizontal e se adapta a telas maiores
- [ ] Estados carregando/erro/vazio implementados
- [ ] HTML semântico e um `<h1>` por página
- [ ] Imagens com `alt`; campos com `label`; botões de ícone com `aria-label`
- [ ] Navegável por teclado, com foco visível
- [ ] Contraste AA respeitado nos dois temas (escuro e claro)
- [ ] Assets importados via módulo, sem caminhos `src/...` em string
