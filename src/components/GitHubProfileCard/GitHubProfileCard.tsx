import GitHubIcon from "@mui/icons-material/GitHub";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { Box, Card, CardActionArea, Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { useId } from "react";

interface GitHubProfileCardProps {
  href: string;
  title: string;
  description: string;
  /** Avisa, no nome acessível do link, que o destino abre em outra aba. */
  opensInNewTabLabel: string;
}

const actionAreaSx: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  justifyContent: "flex-start",
  gap: 2,
  height: "100%",
  p: 3,
  // O Card recorta o conteúdo: o anel de foco fica do lado de dentro.
  "&.Mui-focusVisible": { outlineOffset: -2 },
};

const iconBoxSx: SxProps<Theme> = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: 44,
  height: 44,
  borderRadius: 1,
  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.12),
  color: "primary.main",
};

/** Último card da grade de projetos: link para o perfil no GitHub. */
export const GitHubProfileCard: React.FC<GitHubProfileCardProps> = ({
  href,
  title,
  description,
  opensInNewTabLabel,
}) => {
  const descriptionId = useId();

  return (
    <Card>
      <CardActionArea
        component="a"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${title} (${opensInNewTabLabel})`}
        aria-describedby={descriptionId}
        sx={actionAreaSx}
      >
        <Box component="span" sx={iconBoxSx}>
          <GitHubIcon />
        </Box>

        <Typography component="span" variant="h3">
          {title}
        </Typography>

        <Typography id={descriptionId} component="span" variant="body2" color="text.secondary">
          {description}
        </Typography>

        <OpenInNewIcon fontSize="small" sx={{ mt: "auto", color: "primary.main" }} />
      </CardActionArea>
    </Card>
  );
};
