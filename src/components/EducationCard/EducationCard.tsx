import SchoolIcon from "@mui/icons-material/School";
import { Box, Card, Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";
import { alpha } from "@mui/material/styles";

interface EducationCardProps {
  institution: string;
  course: string;
  period: string;
}

const cardSx: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: 1.5,
  p: 3,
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

export const EducationCard: React.FC<EducationCardProps> = ({ institution, course, period }) => {
  return (
    <Card sx={cardSx}>
      <Box sx={iconBoxSx}>
        <SchoolIcon />
      </Box>
      <Typography variant="h3" component="h3">
        {course}
      </Typography>
      <Typography variant="body2">{institution}</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: "auto" }}>
        {period}
      </Typography>
    </Card>
  );
};
