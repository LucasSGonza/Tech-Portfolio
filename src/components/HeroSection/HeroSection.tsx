import { Box, Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";
import { alpha, keyframes } from "@mui/material/styles";
import type { ReactNode } from "react";

interface HeroSectionProps {
  id: string;
  /** Rótulo curto acima do título. */
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

/** Brilho radial atrás do título; o tema zera a animação com `prefers-reduced-motion`. */
const glowSx: SxProps<Theme> = {
  position: "absolute",
  inset: 0,
  pointerEvents: "none",
  // A elipse termina dentro da seção: a borda do brilho nunca aparece recortada.
  backgroundImage: (theme) =>
    `radial-gradient(ellipse 60% 55% at 50% 45%, ${alpha(theme.palette.primary.main, 0.16)}, transparent)`,
  animation: `${fadeIn} 0.9s ease-out both`,
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  id,
  eyebrow,
  title,
  subtitle,
  children,
}) => {
  const titleId = `${id}-title`;

  return (
    <Box
      component="section"
      id={id}
      aria-labelledby={titleId}
      sx={{
        position: "relative",
        overflow: "hidden",
        scrollMarginTop: (theme) => theme.layout.headerHeight,
        px: { xs: 2, sm: 3 },
        pt: { xs: 10, md: 16 },
        pb: { xs: 2, md: 4 },
      }}
    >
      <Box aria-hidden sx={glowSx} />

      <Box
        sx={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2.5,
          maxWidth: (theme) => theme.layout.contentMaxWidth,
          mx: "auto",
          textAlign: "center",
        }}
      >
        <Typography variant="overline" component="p" color="primary">
          {eyebrow}
        </Typography>
        <Typography id={titleId} variant="h1">
          {title}
        </Typography>
        <Typography variant="subtitle1" component="p" color="text.secondary">
          {subtitle}
        </Typography>
        {children && <Box sx={{ mt: 2 }}>{children}</Box>}
      </Box>
    </Box>
  );
};
