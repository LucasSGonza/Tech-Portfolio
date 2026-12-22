import { Card, Typography } from "@mui/material";
import type { SvgIconComponent } from "@mui/icons-material";

interface TechCardProps {
  name: string;
  icon: SvgIconComponent;
}

export const TechCard: React.FC<TechCardProps> = ({ name, icon: TechnologyIcon }) => {
  return (
    <Card sx={{ display: "flex", alignItems: "center", gap: 1.5, px: 2, py: 1.75 }}>
      <TechnologyIcon sx={{ flexShrink: 0, color: "primary.main" }} />
      <Typography variant="body2" sx={{ fontWeight: 600, minWidth: 0, overflowWrap: "anywhere" }}>
        {name}
      </Typography>
    </Card>
  );
};
