import GitHubIcon from "@mui/icons-material/GitHub";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { Card, CardActionArea, Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";
import { useId } from "react";
import { IconBox } from "@/components/IconBox";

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

/** Card de largura total abaixo da grade de projetos: link para o perfil no GitHub. */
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
        <IconBox icon={GitHubIcon} />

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
