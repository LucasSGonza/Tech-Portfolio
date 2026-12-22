import { useTheme } from "@mui/material/styles";
import { useEffect, useState } from "react";

/** Faixa onde uma seção conta como "visível": do header fixo até 45% da altura da tela. */
const ACTIVE_BAND_BOTTOM_MARGIN = "-55%";
/** Folga para arredondamentos de zoom ao detectar o fim da página. */
const PAGE_BOTTOM_TOLERANCE_PX = 2;

/**
 * Devolve o id da seção que o visitante está lendo, na ordem recebida.
 * Vence a última seção que já entrou na faixa ativa (a de baixo assume assim que
 * passa da linha dos 45%); no fim da página vale a última, que pode ser curta demais
 * para chegar até lá.
 */
export const useActiveSection = <TSectionId extends string>(
  sectionIds: readonly TSectionId[]
): TSectionId => {
  const { layout } = useTheme();
  const [activeSectionId, setActiveSectionId] = useState<TSectionId>(sectionIds[0]);

  useEffect(() => {
    const visibleSectionIds = new Set<string>();

    const updateActiveSection = () => {
      const scrolledToBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - PAGE_BOTTOM_TOLERANCE_PX;

      const nextSectionId = scrolledToBottom
        ? sectionIds[sectionIds.length - 1]
        : [...sectionIds].reverse().find((sectionId) => visibleSectionIds.has(sectionId));

      if (nextSectionId) setActiveSectionId(nextSectionId);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visibleSectionIds.add(entry.target.id);
          else visibleSectionIds.delete(entry.target.id);
        });
        updateActiveSection();
      },
      { rootMargin: `-${layout.headerHeight}px 0px ${ACTIVE_BAND_BOTTOM_MARGIN} 0px` }
    );

    sectionIds.forEach((sectionId) => {
      const section = document.getElementById(sectionId);
      if (section) observer.observe(section);
    });

    window.addEventListener("scroll", updateActiveSection, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateActiveSection);
    };
  }, [sectionIds, layout.headerHeight]);

  return activeSectionId;
};
