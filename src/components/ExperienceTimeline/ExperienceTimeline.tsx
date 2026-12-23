import { Box, Card, Chip, Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";
import { alpha } from "@mui/material/styles";
import type { ExperienceTimelineCompany } from "@/types";

interface ExperienceTimelineProps {
  companies: ExperienceTimelineCompany[];
  listLabel: string;
  /** Texto do chip do cargo atual. */
  currentLabel: string;
}

const listSx = {
  display: "flex",
  flexDirection: "column",
  listStyle: "none",
  m: 0,
  p: 0,
} satisfies SxProps<Theme>;

/** Cargo da linha do tempo: o marcador e a linha até o próximo são pseudo-elementos. */
const roleSx: SxProps<Theme> = {
  position: "relative",
  pl: 4,
  pb: 4,
  "&::before": {
    content: '""',
    position: "absolute",
    left: 0,
    top: (theme) => theme.spacing(0.75),
    width: (theme) => theme.spacing(1.5),
    height: (theme) => theme.spacing(1.5),
    borderRadius: "50%",
    bgcolor: "primary.main",
  },
  "&::after": {
    content: '""',
    position: "absolute",
    // Centralizada no marcador: parte do meio dele e recua metade do próprio traço.
    left: (theme) => theme.spacing(0.75),
    transform: "translateX(-50%)",
    top: (theme) => theme.spacing(2.25),
    // Avança sobre o próximo cargo até encostar no marcador dele.
    bottom: (theme) => theme.spacing(-0.75),
    width: 2,
    bgcolor: "border.main",
  },
  "&:last-of-type": {
    pb: 0,
    "&::after": { display: "none" },
  },
};

const currentChipSx: SxProps<Theme> = {
  color: "primary.main",
  bgcolor: (theme) => alpha(theme.palette.primary.main, 0.12),
};

/** Experiências agrupadas por empresa, com os cargos em uma linha do tempo vertical. */
export const ExperienceTimeline: React.FC<ExperienceTimelineProps> = ({
  companies,
  listLabel,
  currentLabel,
}) => {
  if (companies.length === 0) return null;

  return (
    <Box component="ul" aria-label={listLabel} sx={{ ...listSx, gap: 3 }}>
      {companies.map((company) => (
        <Box component="li" key={company.id}>
          <Card sx={{ p: { xs: 2.5, md: 4 }, overflowWrap: "anywhere" }}>
            <Typography variant="h3" component="h3">
              {company.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {company.location}
            </Typography>

            <Box component="ul" sx={{ ...listSx, mt: 3 }}>
              {company.roles.map((role) => (
                <Box component="li" key={role.id} sx={roleSx}>
                  <Typography variant="body1" component="h4" sx={{ fontWeight: 600 }}>
                    {role.title}
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      {role.employmentType} · {role.period}
                    </Typography>
                    {role.isCurrent && (
                      <Chip label={currentLabel} size="small" sx={currentChipSx} />
                    )}
                  </Box>
                  <Typography variant="body2" sx={{ mt: 1.5, whiteSpace: "pre-line" }}>
                    {role.description}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Card>
        </Box>
      ))}
    </Box>
  );
};
