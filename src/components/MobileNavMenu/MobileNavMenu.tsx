import CloseIcon from "@mui/icons-material/Close";
import ComputerIcon from "@mui/icons-material/Computer";
import HomeIcon from "@mui/icons-material/Home";
import MenuIcon from "@mui/icons-material/Menu";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import PersonIcon from "@mui/icons-material/Person";
import SchoolIcon from "@mui/icons-material/School";
import WorkIcon from "@mui/icons-material/Work";
import type { SvgIconComponent } from "@mui/icons-material";
import { IconButton, ListItemIcon, ListItemText, Menu, MenuItem } from "@mui/material";
import { useState } from "react";
import type { MouseEvent } from "react";
import { useLanguage } from "@/hooks";
import type { SectionId } from "@/types";
import { SECTION_ORDER } from "@/util";

interface MobileNavMenuProps {
  activeSectionId: SectionId;
}

const MENU_ID = "site-navigation-menu";

const SECTION_ICONS: Record<SectionId, SvgIconComponent> = {
  home: HomeIcon,
  about: PersonIcon,
  tech: ComputerIcon,
  experience: WorkIcon,
  education: SchoolIcon,
  projects: MenuBookIcon,
};

/** Botão e lista de links-âncora do header em telas abaixo de `lg`. */
export const MobileNavMenu: React.FC<MobileNavMenuProps> = ({ activeSectionId }) => {
  const { t } = useLanguage();
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);

  const isMenuOpen = Boolean(menuAnchor);

  const handleToggleMenu = (event: MouseEvent<HTMLElement>) => {
    setMenuAnchor(isMenuOpen ? null : event.currentTarget);
  };

  const handleCloseMenu = () => {
    setMenuAnchor(null);
  };

  return (
    <>
      <IconButton
        color="inherit"
        aria-label={isMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
        aria-haspopup="true"
        aria-controls={isMenuOpen ? MENU_ID : undefined}
        aria-expanded={isMenuOpen}
        onClick={handleToggleMenu}
      >
        {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
      </IconButton>

      {/* Sem trava de rolagem: o link escolhido precisa rolar a página enquanto o menu fecha. */}
      <Menu
        id={MENU_ID}
        anchorEl={menuAnchor}
        open={isMenuOpen}
        onClose={handleCloseMenu}
        disableScrollLock
        slotProps={{ list: { "aria-label": t.nav.label } }}
      >
        {SECTION_ORDER.map((sectionId) => {
          const SectionIcon = SECTION_ICONS[sectionId];
          const isActive = sectionId === activeSectionId;

          return (
            <MenuItem
              key={sectionId}
              component="a"
              href={`#${sectionId}`}
              selected={isActive}
              aria-current={isActive ? "true" : undefined}
              onClick={handleCloseMenu}
              sx={{ minHeight: 44, minWidth: 200 }}
            >
              <ListItemIcon>
                <SectionIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>{t.nav[sectionId]}</ListItemText>
            </MenuItem>
          );
        })}
      </Menu>
    </>
  );
};
