import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { IconButton, Tooltip } from "@mui/material";
import { useLanguage, useThemeMode } from "@/hooks";

export const ThemeModeToggle: React.FC = () => {
  const { t } = useLanguage();
  const { mode, toggleMode } = useThemeMode();

  // O rótulo e o ícone descrevem a ação (o modo que será ativado), não o modo atual.
  const isDarkMode = mode === "dark";
  const label = isDarkMode ? t.themeMode.enableLight : t.themeMode.enableDark;

  return (
    <Tooltip title={label} arrow>
      <IconButton color="inherit" aria-label={label} onClick={toggleMode}>
        {isDarkMode ? <LightModeIcon /> : <DarkModeIcon />}
      </IconButton>
    </Tooltip>
  );
};
