import CloseIcon from "@mui/icons-material/Close";
import ComputerIcon from "@mui/icons-material/Computer";
import HomeIcon from "@mui/icons-material/Home";
import MenuIcon from "@mui/icons-material/Menu";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import type { SvgIconComponent } from "@mui/icons-material";
import {
  Box,
  IconButton,
  Link,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  useScrollTrigger,
} from "@mui/material";
import type { SxProps, Theme } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { useState } from "react";
import type { MouseEvent } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ThemeModeToggle } from "@/components/ThemeModeToggle";
import { useLanguage } from "@/hooks";
import type { SectionId } from "@/types";
import { MAIN_CONTENT_ID, SECTION_IDS, SECTION_ORDER } from "@/util";

interface SiteHeaderProps {
  activeSectionId: SectionId;
}

const MOBILE_MENU_ID = "site-navigation-menu";
const HEADER_BLUR = "blur(12px)";

const SECTION_ICONS: Record<SectionId, SvgIconComponent> = {
  home: HomeIcon,
  tech: ComputerIcon,
  projects: MenuBookIcon,
};

const skipLinkSx: SxProps<Theme> = {
  position: "absolute",
  top: (theme) => theme.spacing(1),
  left: (theme) => theme.spacing(2),
  zIndex: 1,
  px: 2,
  py: 1,
  borderRadius: 1,
  bgcolor: "background.elevated",
  color: "text.primary",
  // Fora da tela até receber foco pelo teclado.
  transform: "translateY(-200%)",
  "&:focus": { transform: "none" },
};

const navLinkSx: SxProps<Theme> = {
  position: "relative",
  display: "inline-flex",
  alignItems: "center",
  minHeight: 44,
  px: 1.5,
  borderRadius: 1,
  color: "text.secondary",
  fontWeight: 600,
  transition: (theme) => theme.transitions.create("color", { duration: 150 }),
  "&:hover": { color: "text.primary" },
  "&::after": {
    content: '""',
    position: "absolute",
    left: (theme) => theme.spacing(1.5),
    right: (theme) => theme.spacing(1.5),
    bottom: (theme) => theme.spacing(0.75),
    height: 2,
    bgcolor: "primary.main",
    transform: "scaleX(0)",
    transition: (theme) => theme.transitions.create("transform", { duration: 150 }),
  },
  '&[aria-current="true"]': {
    color: "text.primary",
    "&::after": { transform: "scaleX(1)" },
  },
};

export const SiteHeader: React.FC<SiteHeaderProps> = ({ activeSectionId }) => {
  const { t } = useLanguage();
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
  const hasScrolled = useScrollTrigger({ disableHysteresis: true, threshold: 0 });

  const isMenuOpen = Boolean(menuAnchor);

  const handleToggleMenu = (event: MouseEvent<HTMLElement>) => {
    setMenuAnchor(isMenuOpen ? null : event.currentTarget);
  };

  const handleCloseMenu = () => {
    setMenuAnchor(null);
  };

  const getAriaCurrent = (sectionId: SectionId) =>
    sectionId === activeSectionId ? "true" : undefined;

  return (
    <Box
      component="header"
      sx={{
        position: "sticky",
        top: 0,
        zIndex: "appBar",
        height: (theme) => theme.layout.headerHeight,
        bgcolor: (theme) => alpha(theme.palette.background.default, 0.8),
        backdropFilter: HEADER_BLUR,
        borderBottom: 1,
        borderColor: "border.muted",
        boxShadow: hasScrolled ? 3 : "none",
        transition: (theme) => theme.transitions.create("box-shadow"),
      }}
    >
      <Link href={`#${MAIN_CONTENT_ID}`} sx={skipLinkSx}>
        {t.nav.skipToContent}
      </Link>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
          height: "100%",
          maxWidth: (theme) => theme.layout.headerMaxWidth,
          mx: "auto",
          px: { xs: 2, sm: 3 },
        }}
      >
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Link
            href={`#${SECTION_IDS.home}`}
            variant="mono"
            color="text.primary"
            underline="none"
            sx={{ display: "inline-block", lineHeight: 1.3 }}
          >
            {t.header.title}
          </Link>
        </Box>

        <Box component="nav" aria-label={t.nav.label} sx={{ display: { xs: "none", md: "block" } }}>
          <Box component="ul" sx={{ display: "flex", gap: 1, listStyle: "none", m: 0, p: 0 }}>
            {SECTION_ORDER.map((sectionId) => (
              <Box component="li" key={sectionId}>
                <Link
                  href={`#${sectionId}`}
                  underline="none"
                  aria-current={getAriaCurrent(sectionId)}
                  sx={navLinkSx}
                >
                  {t.nav[sectionId]}
                </Link>
              </Box>
            ))}
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            flex: 1,
            justifyContent: "flex-end",
            alignItems: "center",
            color: "text.secondary",
          }}
        >
          <LanguageSwitcher />
          <ThemeModeToggle />
          <IconButton
            color="inherit"
            aria-label={isMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-haspopup="true"
            aria-controls={isMenuOpen ? MOBILE_MENU_ID : undefined}
            aria-expanded={isMenuOpen}
            onClick={handleToggleMenu}
            sx={{ display: { md: "none" } }}
          >
            {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </IconButton>
        </Box>
      </Box>

      {/* Sem trava de rolagem: o link escolhido precisa rolar a página enquanto o menu fecha. */}
      <Menu
        id={MOBILE_MENU_ID}
        anchorEl={menuAnchor}
        open={isMenuOpen}
        onClose={handleCloseMenu}
        disableScrollLock
        slotProps={{ list: { "aria-label": t.nav.label } }}
      >
        {SECTION_ORDER.map((sectionId) => {
          const SectionIcon = SECTION_ICONS[sectionId];

          return (
            <MenuItem
              key={sectionId}
              component="a"
              href={`#${sectionId}`}
              selected={sectionId === activeSectionId}
              aria-current={getAriaCurrent(sectionId)}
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
    </Box>
  );
};
