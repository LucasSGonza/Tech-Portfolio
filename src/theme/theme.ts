import { createTheme } from "@mui/material/styles";
import type { PaletteOptions, Theme } from "@mui/material/styles";
import type { ThemeMode } from "@/types";

/** Bordas: a principal tem 3:1 para controles; a sutil é decorativa (cards, header). */
interface BorderPalette {
  main: string;
  muted: string;
}

/** Botão sólido: o acento claro do modo escuro não dá contraste com texto branco. */
interface SolidButtonPalette {
  main: string;
  hover: string;
  contrastText: string;
}

/** Medidas fixas do layout de página única. */
interface LayoutTokens {
  /** Altura do header fixo; também é o `scroll-margin-top` das seções. */
  headerHeight: number;
  headerMaxWidth: number;
  contentMaxWidth: number;
  sectionHeaderMaxWidth: number;
}

declare module "@mui/material/styles" {
  interface Palette {
    border: BorderPalette;
    solidButton: SolidButtonPalette;
  }

  interface PaletteOptions {
    border?: BorderPalette;
    solidButton?: SolidButtonPalette;
  }

  interface TypeBackground {
    /** Superfícies acima do conteúdo: menus e diálogo. */
    elevated: string;
  }

  interface Theme {
    layout: LayoutTokens;
  }

  interface ThemeOptions {
    layout?: LayoutTokens;
  }

  interface TypographyVariants {
    mono: React.CSSProperties;
  }

  interface TypographyVariantsOptions {
    mono?: React.CSSProperties;
  }
}

declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    mono: true;
  }
}

const SANS_FONT_FAMILY = '"Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const MONO_FONT_FAMILY = '"JetBrains Mono", Consolas, Menlo, monospace';

const CONTROL_RADIUS = 6;
const CARD_RADIUS = 10;
const DIALOG_RADIUS = 15;

const LAYOUT: LayoutTokens = {
  headerHeight: 64,
  headerMaxWidth: 1440,
  contentMaxWidth: 1080,
  sectionHeaderMaxWidth: 680,
};

// Contrastes WCAG 2.1 calculados para cada par (ver "Cores" no web-interface-guide.md).
const PALETTES: Record<ThemeMode, PaletteOptions> = {
  dark: {
    mode: "dark",
    primary: { main: "#7CB7FF", dark: "#2F6FD1" },
    background: { default: "#191919", paper: "#222222", elevated: "#2B2B2B" },
    text: { primary: "#EDEDED", secondary: "#B4B4B4" },
    divider: "#737373",
    border: { main: "#737373", muted: "rgba(255, 255, 255, 0.10)" },
    solidButton: { main: "#2F6FD1", hover: "#285FB3", contrastText: "#FFFFFF" },
  },
  light: {
    mode: "light",
    primary: { main: "#1D5FBF" },
    background: { default: "#F7F5EF", paper: "#FFFFFF", elevated: "#EDEAE1" },
    text: { primary: "#191919", secondary: "#55524B" },
    divider: "#86827A",
    border: { main: "#86827A", muted: "rgba(25, 25, 25, 0.12)" },
    solidButton: { main: "#1D5FBF", hover: "#174C99", contrastText: "#FFFFFF" },
  },
};

export const createAppTheme = (mode: ThemeMode): Theme =>
  createTheme({
    // Expõe os tokens como `--mui-palette-*` para o CSS global (`src/css/index.css`).
    cssVariables: true,
    palette: PALETTES[mode],
    layout: LAYOUT,
    shape: { borderRadius: CONTROL_RADIUS },
    typography: {
      fontFamily: SANS_FONT_FAMILY,
      h1: {
        fontSize: "clamp(2.4rem, 6vw, 4.25rem)",
        fontWeight: 800,
        lineHeight: 1.05,
        letterSpacing: "-0.035em",
      },
      h2: {
        fontSize: "clamp(1.9rem, 4vw, 2.75rem)",
        fontWeight: 800,
        lineHeight: 1.1,
        letterSpacing: "-0.03em",
      },
      h3: { fontSize: "1.125rem", fontWeight: 600, lineHeight: 1.35 },
      h4: { fontWeight: 600 },
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600 },
      subtitle1: { fontSize: "1.125rem", lineHeight: 1.6 },
      button: { fontWeight: 600, textTransform: "none" },
      overline: {
        fontFamily: MONO_FONT_FAMILY,
        fontSize: "0.75rem",
        fontWeight: 600,
        letterSpacing: "0.12em",
        lineHeight: 1.5,
      },
      mono: { fontFamily: MONO_FONT_FAMILY, fontSize: "0.875rem", fontWeight: 600 },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: (theme) => ({
          html: { scrollBehavior: "smooth" },
          ":focus-visible": {
            outline: `2px solid ${theme.palette.primary.main}`,
            outlineOffset: 2,
          },
          // Vale para todas as transições e animações, inclusive as do MUI (diálogo, menu, tooltip).
          "@media (prefers-reduced-motion: reduce)": {
            "*, *::before, *::after": {
              animationDuration: "0.01ms !important",
              animationIterationCount: "1 !important",
              transitionDuration: "0.01ms !important",
              scrollBehavior: "auto !important",
            },
          },
        }),
      },
      MuiButtonBase: {
        styleOverrides: {
          // O ButtonBase zera o `outline`; o anel de foco precisa vencer essa regra.
          root: ({ theme }) => ({
            "&.Mui-focusVisible": {
              outline: `2px solid ${theme.palette.primary.main}`,
              outlineOffset: 2,
            },
          }),
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { minHeight: 44, paddingInline: 18 },
          containedPrimary: ({ theme }) => ({
            backgroundColor: theme.palette.solidButton.main,
            color: theme.palette.solidButton.contrastText,
            "&:hover": { backgroundColor: theme.palette.solidButton.hover },
          }),
          outlined: ({ theme }) => ({
            borderColor: theme.palette.border.main,
            color: theme.palette.text.primary,
            "&:hover": {
              borderColor: theme.palette.primary.main,
              backgroundColor: theme.palette.action.hover,
            },
          }),
        },
      },
      MuiCard: {
        defaultProps: { variant: "outlined" },
        styleOverrides: {
          root: ({ theme }) => ({
            height: "100%",
            borderRadius: CARD_RADIUS,
            borderColor: theme.palette.border.muted,
            backgroundColor: theme.palette.background.paper,
            transition: theme.transitions.create("border-color", { duration: 150 }),
            "&:hover": { borderColor: theme.palette.primary.main },
          }),
        },
      },
      MuiChip: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: CONTROL_RADIUS,
            fontFamily: MONO_FONT_FAMILY,
            fontSize: theme.typography.pxToRem(12),
            color: theme.palette.text.secondary,
          }),
          outlined: ({ theme }) => ({ borderColor: theme.palette.border.muted }),
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: ({ theme }) => ({
            borderRadius: DIALOG_RADIUS,
            backgroundColor: theme.palette.background.elevated,
            border: `1px solid ${theme.palette.border.muted}`,
          }),
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: ({ theme }) => ({
            borderRadius: CARD_RADIUS,
            backgroundColor: theme.palette.background.elevated,
            border: `1px solid ${theme.palette.border.muted}`,
          }),
        },
      },
      MuiPaper: {
        // No modo escuro o MUI clareia o Paper conforme a elevação; os tokens já definem a cor final.
        styleOverrides: { root: { backgroundImage: "none" } },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: ({ theme }) => ({
            backgroundColor: theme.palette.text.primary,
            color: theme.palette.background.default,
            fontSize: theme.typography.pxToRem(13),
            fontWeight: 600,
          }),
          arrow: ({ theme }) => ({ color: theme.palette.text.primary }),
        },
      },
    },
  });
