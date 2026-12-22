import SchoolIcon from "@mui/icons-material/School";
import { Card, Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";
import { IconBox } from "@/components/IconBox";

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

export const EducationCard: React.FC<EducationCardProps> = ({ institution, course, period }) => {
  return (
    <Card sx={cardSx}>
      <IconBox icon={SchoolIcon} />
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
