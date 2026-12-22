import { Box, Button, IconButton, Tooltip } from "@mui/material";
import { PixelIcon } from "@/components/PixelIcon";
import type { SocialLink } from "@/types";

interface SocialLinksProps {
  links: Array<SocialLink & { name: string }>;
  ariaLabel: string;
  /** Versão só com ícones (rodapé); o nome vira `aria-label` e tooltip. */
  isCompact?: boolean;
}

const EXTERNAL_LINK_PROPS = { target: "_blank", rel: "noopener noreferrer" } as const;

export const SocialLinks: React.FC<SocialLinksProps> = ({ links, ariaLabel, isCompact = false }) => {
  return (
    <Box
      component="ul"
      aria-label={ariaLabel}
      sx={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: isCompact ? 0.5 : 1.5,
        listStyle: "none",
        m: 0,
        p: 0,
      }}
    >
      {links.map((link) => {
        const externalProps = link.isExternal ? EXTERNAL_LINK_PROPS : {};
        const icon = <PixelIcon src={link.icon} alt="" size={20} />;

        return (
          <Box component="li" key={link.id}>
            {isCompact ? (
              <Tooltip title={link.name} arrow>
                <IconButton
                  component="a"
                  href={link.href}
                  aria-label={link.name}
                  {...externalProps}
                  sx={{ color: "text.secondary", "&:hover": { color: "primary.main" } }}
                >
                  {icon}
                </IconButton>
              </Tooltip>
            ) : (
              <Button
                component="a"
                href={link.href}
                variant="outlined"
                startIcon={icon}
                {...externalProps}
              >
                {link.name}
              </Button>
            )}
          </Box>
        );
      })}
    </Box>
  );
};
