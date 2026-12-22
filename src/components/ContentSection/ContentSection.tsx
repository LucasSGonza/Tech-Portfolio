import { Box, Typography } from "@mui/material";
import type { ReactNode } from "react";

interface ContentSectionProps {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
}

/** Seção da página única: cabeçalho centralizado (título + introdução) e o conteúdo abaixo. */
export const ContentSection: React.FC<ContentSectionProps> = ({ id, title, intro, children }) => {
  const titleId = `${id}-title`;

  return (
    <Box
      component="section"
      id={id}
      aria-labelledby={titleId}
      sx={{
        scrollMarginTop: (theme) => theme.layout.headerHeight,
        px: { xs: 2, sm: 3 },
        pt: { xs: 10, md: 14 },
      }}
    >
      <Box sx={{ maxWidth: (theme) => theme.layout.contentMaxWidth, mx: "auto" }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            maxWidth: (theme) => theme.layout.sectionHeaderMaxWidth,
            mx: "auto",
            mb: { xs: 5, md: 7 },
            textAlign: "center",
          }}
        >
          <Typography id={titleId} variant="h2">
            {title}
          </Typography>
          {intro && (
            <Typography variant="subtitle1" component="p" color="text.secondary">
              {intro}
            </Typography>
          )}
        </Box>
        {children}
      </Box>
    </Box>
  );
};
