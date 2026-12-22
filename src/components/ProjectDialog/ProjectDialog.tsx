import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useLanguage } from "@/hooks";
import type { Project } from "@/types";

interface ProjectDialogProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const TITLE_ID = "project-dialog-title";
const EXTERNAL_LINK_PROPS = { target: "_blank", rel: "noopener noreferrer" } as const;

export const ProjectDialog: React.FC<ProjectDialogProps> = ({ project, isOpen, onClose }) => {
  const { t } = useLanguage();

  if (!project) return null;

  const ProjectIcon = project.icon;

  return (
    <Dialog open={isOpen} onClose={onClose} fullWidth maxWidth="sm" aria-labelledby={TITLE_ID}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, pl: 3, pr: 1.5, pt: 2 }}>
        <ProjectIcon sx={{ color: "primary.main" }} />
        <DialogTitle id={TITLE_ID} sx={{ flex: 1, minWidth: 0, p: 0, overflowWrap: "anywhere" }}>
          {project.name}
        </DialogTitle>
        <IconButton aria-label={t.projects.close} onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </Box>

      <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          <Typography variant="overline" component="h3" color="text.secondary">
            {t.projects.summaryLabel}
          </Typography>
          <Typography>{t.projects.summaries[project.id]}</Typography>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          <Typography variant="overline" component="h3" color="text.secondary">
            {t.projects.technologiesLabel}
          </Typography>
          <Box
            component="ul"
            sx={{ display: "flex", flexWrap: "wrap", gap: 1, listStyle: "none", m: 0, p: 0 }}
          >
            {project.technologies.map((technology) => (
              <Box component="li" key={technology.id}>
                <Chip label={technology.name} variant="outlined" />
              </Box>
            ))}
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ flexWrap: "wrap", gap: 1, px: 3, pb: 3 }}>
        <Button component="a" href={project.repositoryUrl} variant="contained" {...EXTERNAL_LINK_PROPS}>
          {t.projects.repository}
        </Button>
        {project.demoUrl && (
          <Button component="a" href={project.demoUrl} variant="outlined" {...EXTERNAL_LINK_PROPS}>
            {t.projects.demo}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};
