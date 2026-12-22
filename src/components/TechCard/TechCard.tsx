import { Card, Typography } from "@mui/material";
import { PixelIcon } from "@/components/PixelIcon";

interface TechCardProps {
  name: string;
  icon: string;
}

export const TechCard: React.FC<TechCardProps> = ({ name, icon }) => {
  return (
    <Card sx={{ display: "flex", alignItems: "center", gap: 1.5, px: 2, py: 1.75 }}>
      <PixelIcon src={icon} alt="" size={28} />
      <Typography variant="body2" sx={{ fontWeight: 600, minWidth: 0, overflowWrap: "anywhere" }}>
        {name}
      </Typography>
    </Card>
  );
};
