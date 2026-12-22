import { Box, Card, CardActionArea, Chip, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { PixelIcon } from "@/components/PixelIcon";
import type { Project, ProjectId } from "@/types";

interface ProjectCardProps {
  project: Project;
  summary: string;
  /** Prefixo do nome acessível do botão (ex.: "Ver detalhes do projeto"). */
  openDetailsLabel: string;
  onSelect: (projectId: ProjectId) => void;
}

const SUMMARY_MAX_LINES = 3;

/**
 * Card inteiro é um botão que abre os detalhes. Dentro de um `button` só cabe
 * conteúdo de fraseado, por isso tudo é renderizado como `span`.
 */
export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  summary,
  openDetailsLabel,
  onSelect,
}) => {
  const summaryId = `project-${project.id}-summary`;

  return (
    <Card>
      <CardActionArea
        aria-label={`${openDetailsLabel}: ${project.name}`}
        aria-describedby={summaryId}
        onClick={() => onSelect(project.id)}
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "flex-start",
          gap: 2,
          height: "100%",
          p: 3,
          // O Card recorta o conteúdo: o anel de foco fica do lado de dentro.
          "&.Mui-focusVisible": { outlineOffset: -2 },
        }}
      >
        <Box
          component="span"
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 44,
            height: 44,
            borderRadius: 1,
            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.12),
            color: "primary.main",
          }}
        >
          <PixelIcon src={project.icon} alt="" size={28} />
        </Box>

        <Typography component="span" variant="h3">
          {project.name}
        </Typography>

        <Typography
          id={summaryId}
          component="span"
          variant="body2"
          color="text.secondary"
          sx={{
            display: "-webkit-box",
            WebkitLineClamp: SUMMARY_MAX_LINES,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {summary}
        </Typography>

        <Box component="span" sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, mt: "auto" }}>
          {project.technologies.map((technology) => (
            <Chip
              key={technology.id}
              component="span"
              label={technology.name}
              size="small"
              variant="outlined"
            />
          ))}
        </Box>
      </CardActionArea>
    </Card>
  );
};
