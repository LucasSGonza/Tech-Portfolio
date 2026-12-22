import { Box, Typography } from "@mui/material";
import type { ReactNode } from "react";

interface SiteFooterProps {
  ownerName: string;
  children?: ReactNode;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ ownerName, children }) => {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        mt: { xs: 10, md: 14 },
        px: { xs: 2, sm: 3 },
        py: 4,
        borderTop: 1,
        borderColor: "border.muted",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          maxWidth: (theme) => theme.layout.contentMaxWidth,
          mx: "auto",
        }}
      >
        <Typography variant="body2" color="text.secondary">
          © {currentYear} {ownerName}
        </Typography>
        {children}
      </Box>
    </Box>
  );
};
