import { Card, Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";

interface AboutCardProps {
  paragraphs: string[];
}

const cardSx: SxProps<Theme> = {
  display: "flex",
  flexDirection: "column",
  gap: 2,
  maxWidth: (theme) => theme.layout.sectionHeaderMaxWidth,
  mx: "auto",
  p: { xs: 3, md: 4 },
};

export const AboutCard: React.FC<AboutCardProps> = ({ paragraphs }) => {
  return (
    <Card sx={cardSx}>
      {paragraphs.map((paragraph) => (
        <Typography key={paragraph} variant="body1" component="p">
          {paragraph}
        </Typography>
      ))}
    </Card>
  );
};
