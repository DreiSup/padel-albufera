import { getTranslations } from "next-intl/server";

import { Section, SectionHeading } from "@/components/ui/section";
import { ProjectCard } from "@/components/project-card";
import { FEATURED_PROJECT_IDS, PROJECTS } from "@/lib/projects";

/**
 * «Nuestras obras, nuestras fotos»: 6 obras sobre banda oscura. En móvil es
 * una tira con scroll horizontal DENTRO de su caja (la página no desborda);
 * desde 900 px, rejilla de 3 columnas.
 */
export async function ProjectsTeaser() {
  const t = await getTranslations();
  const proyectos = FEATURED_PROJECT_IDS.map((id) => PROJECTS.find((p) => p.id === id)!);
  return (
    <Section tone="dark" innerClassName="overflow-hidden">
      <SectionHeading tone="dark" eyebrow={t("projectsTeaser.eyebrow")} title={t("projectsTeaser.title")} />
      <ul className="-mx-5 mt-4 flex gap-3.5 overflow-x-auto px-5 pb-2 [scrollbar-width:thin] min-[900px]:mx-0 min-[900px]:grid min-[900px]:grid-cols-3 min-[900px]:gap-4 min-[900px]:overflow-visible min-[900px]:px-0 min-[900px]:pb-0">
        {proyectos.map((p) => (
          <li key={p.id} className="w-[295px] shrink-0 min-[900px]:w-auto min-[900px]:min-w-0">
            <ProjectCard
              project={p}
              tag={t(`projectsData.${p.id}.tag`)}
              title={t(`projectsData.${p.id}.title`)}
              sizes="(max-width: 900px) and (min-resolution: 2.5dppx) 197px, (max-width: 900px) 295px, 380px"
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
