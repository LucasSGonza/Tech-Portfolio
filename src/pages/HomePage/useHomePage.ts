import { useEffect, useState } from "react";
import { useActiveSection, useLanguage } from "@/hooks";
import type { Project, ProjectId, TechnologyId } from "@/types";
import { isSectionId, PROJECTS, SECTION_ORDER, TECHNOLOGIES } from "@/util";

export const useHomePage = () => {
  const activeSectionId = useActiveSection(SECTION_ORDER);
  const { t } = useLanguage();

  const localizedNames: Partial<Record<TechnologyId, string>> = t.tech.localizedNames;
  const technologies = TECHNOLOGIES.map((technology) => ({
    ...technology,
    name: localizedNames[technology.id] ?? technology.name,
  }));

  // O projeto selecionado é mantido após fechar para o conteúdo não sumir
  // durante a animação de saída do diálogo.
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Quem chega por um link antigo (/tech → /#tech) ou abre a página já com a âncora
  // chega antes de as seções existirem, e o navegador não rola sozinho depois.
  // A rolagem espera as fontes: a troca de fonte muda a altura do hero e desalinharia a seção.
  useEffect(() => {
    const sectionId = window.location.hash.slice(1);
    if (!isSectionId(sectionId)) return;

    let isActive = true;

    document.fonts.ready.then(() => {
      if (!isActive) return;
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "instant", block: "start" });
    });

    return () => {
      isActive = false;
    };
  }, []);

  const handleSelectProject = (projectId: ProjectId) => {
    const project = PROJECTS.find((candidate) => candidate.id === projectId);
    if (!project) return;

    setSelectedProject(project);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
  };

  return {
    activeSectionId,
    technologies,
    projects: PROJECTS,
    selectedProject,
    isDialogOpen,
    handleSelectProject,
    handleCloseDialog,
  };
};
