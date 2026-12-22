import { Box, Link, useScrollTrigger } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { MobileNavMenu } from "@/components/MobileNavMenu";
import { ThemeModeToggle } from "@/components/ThemeModeToggle";
import { useLanguage } from "@/hooks";
import type { SectionId } from "@/types";
import { MAIN_CONTENT_ID, SECTION_IDS, SECTION_ORDER } from "@/util";

interface SiteHeaderProps {
  activeSectionId: SectionId;
}

const HEADER_BLUR = "blur(12px)";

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
  const hasScrolled = useScrollTrigger({ disableHysteresis: true, threshold: 0 });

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

        <Box component="nav" aria-label={t.nav.label} sx={{ display: { xs: "none", lg: "block" } }}>
          <Box component="ul" sx={{ display: "flex", gap: 1, listStyle: "none", m: 0, p: 0 }}>
            {SECTION_ORDER.map((sectionId) => (
              <Box component="li" key={sectionId}>
                <Link
                  href={`#${sectionId}`}
                  underline="none"
                  aria-current={sectionId === activeSectionId ? "true" : undefined}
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
          <Box component="nav" aria-label={t.nav.label} sx={{ display: { xs: "flex", lg: "none" } }}>
            <MobileNavMenu activeSectionId={activeSectionId} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
