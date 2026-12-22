import { Box } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";
import {
  AboutCard,
  ContentSection,
  EducationCard,
  ExperienceTimeline,
  GitHubProfileCard,
  HeroSection,
  ProjectCard,
  ProjectDialog,
  SiteFooter,
  SiteHeader,
  SocialLinks,
  TechCard,
} from "@/components";
import { useLanguage } from "@/hooks";
import { MAIN_CONTENT_ID, PROFILE, SECTION_IDS, SOCIAL_LINKS } from "@/util";
import { useHomePage } from "./useHomePage";

const cardGridSx: SxProps<Theme> = {
  display: "grid",
  gap: 2,
  listStyle: "none",
  m: 0,
  p: 0,
};

const techGridSx: SxProps<Theme> = {
  ...cardGridSx,
  gridTemplateColumns: {
    xs: "repeat(2, minmax(0, 1fr))",
    sm: "repeat(3, minmax(0, 1fr))",
    md: "repeat(4, minmax(0, 1fr))",
    lg: "repeat(6, minmax(0, 1fr))",
  },
};

const educationGridSx: SxProps<Theme> = {
  ...cardGridSx,
  gridTemplateColumns: {
    xs: "minmax(0, 1fr)",
    md: "repeat(2, minmax(0, 1fr))",
  },
};

const projectGridSx: SxProps<Theme> = {
  ...cardGridSx,
  gridTemplateColumns: {
    xs: "minmax(0, 1fr)",
    md: "repeat(2, minmax(0, 1fr))",
    lg: "repeat(3, minmax(0, 1fr))",
  },
};

export const HomePage: React.FC = () => {
  const { t } = useLanguage();
  const {
    activeSectionId,
    technologies,
    experienceCompanies,
    educationItems,
    projects,
    selectedProject,
    isDialogOpen,
    handleSelectProject,
    handleCloseDialog,
  } = useHomePage();

  const socialLinks = SOCIAL_LINKS.map((link) => ({ ...link, name: t.home.social[link.id] }));

  return (
    <>
      <SiteHeader activeSectionId={activeSectionId} />

      {/* `tabIndex={-1}` deixa o link "pular para o conteúdo" mover o foco para cá. */}
      <Box component="main" id={MAIN_CONTENT_ID} tabIndex={-1} sx={{ "&:focus": { outline: "none" } }}>
        <HeroSection
          id={SECTION_IDS.home}
          eyebrow={t.home.role}
          title={PROFILE.name}
          subtitle={PROFILE.adjective}
        >
          <SocialLinks links={socialLinks} ariaLabel={t.home.socialLabel} />
        </HeroSection>

        <ContentSection id={SECTION_IDS.about} title={t.about.title}>
          <AboutCard paragraphs={t.about.paragraphs} />
        </ContentSection>

        <ContentSection id={SECTION_IDS.tech} title={t.tech.title} intro={t.tech.intro}>
          <Box component="ul" aria-label={t.tech.listLabel} sx={techGridSx}>
            {technologies.map((technology) => (
              <Box component="li" key={technology.id}>
                <TechCard name={technology.name} icon={technology.icon} />
              </Box>
            ))}
          </Box>
        </ContentSection>

        <ContentSection
          id={SECTION_IDS.experience}
          title={t.experience.title}
          intro={t.experience.intro}
        >
          <ExperienceTimeline
            companies={experienceCompanies}
            listLabel={t.experience.listLabel}
            currentLabel={t.experience.currentChip}
          />
        </ContentSection>

        <ContentSection
          id={SECTION_IDS.education}
          title={t.education.title}
          intro={t.education.intro}
        >
          {educationItems.length > 0 && (
            <Box component="ul" aria-label={t.education.listLabel} sx={educationGridSx}>
              {educationItems.map((item) => (
                <Box component="li" key={item.id}>
                  <EducationCard
                    institution={item.institution}
                    course={item.course}
                    period={item.period}
                  />
                </Box>
              ))}
            </Box>
          )}
        </ContentSection>

        <ContentSection id={SECTION_IDS.projects} title={t.projects.title} intro={t.projects.intro}>
          <Box component="ul" aria-label={t.projects.listLabel} sx={projectGridSx}>
            {projects.map((project) => (
              <Box component="li" key={project.id}>
                <ProjectCard
                  project={project}
                  summary={t.projects.summaries[project.id]}
                  openDetailsLabel={t.projects.openDetails}
                  onSelect={handleSelectProject}
                />
              </Box>
            ))}
            <Box component="li">
              <GitHubProfileCard
                href={PROFILE.githubUrl}
                title={t.projects.githubCard.title}
                description={t.projects.githubCard.description}
                opensInNewTabLabel={t.projects.githubCard.opensInNewTab}
              />
            </Box>
          </Box>
        </ContentSection>
      </Box>

      <SiteFooter ownerName={PROFILE.name}>
        <SocialLinks links={socialLinks} ariaLabel={t.home.socialLabel} isCompact />
      </SiteFooter>

      <ProjectDialog project={selectedProject} isOpen={isDialogOpen} onClose={handleCloseDialog} />
    </>
  );
};
