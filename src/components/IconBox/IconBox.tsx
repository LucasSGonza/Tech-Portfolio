import { Box } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";
import { alpha } from "@mui/material/styles";
import type { SvgIconComponent } from "@mui/icons-material";

interface IconBoxProps {
  icon: SvgIconComponent;
}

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

/**
 * Ícone em quadrado. É sempre um `span` porque é usado dentro de `button` e de
 * `a`, onde só cabe conteúdo de fraseado; com `display: flex` o visual é o mesmo.
 */
export const IconBox: React.FC<IconBoxProps> = ({ icon: Icon }) => {
  return (
    <Box component="span" sx={iconBoxSx}>
      <Icon />
    </Box>
  );
};
