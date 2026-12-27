import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StickyCta } from "@/components/sticky-cta";
import { PageHero } from "@/components/page-hero";
import { CtaBand } from "@/components/cta-band";
import { Section } from "@/components/ui/section";
import { ProjectCard } from "@/components/project-card";
import { ProjectsGallery, type GalleryItem } from "@/components/proyectos/gallery";
import { metadataPagina } from "@/lib/metadata";
import { PROJECTS } from "@/lib/projects";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects" });

  return metadataPagina({
    locale,
    ruta: "/proyectos",
    title: `${t("hero.h1")} | Pádel & Pickleball Albufera`,
    description: t("hero.sub"),
  });
}

export default async function ProyectosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  const items: GalleryItem[] = PROJECTS.map((p) => ({
    id: p.id,
    category: p.category,
    card: (
      <ProjectCard
        project={p}
        tag={t(`projectsData.${p.id}.tag`)}
        title={t(`projectsData.${p.id}.title`)}
        tone="light"
        sizes="(max-width: 600px) and (min-resolution: 2.5dppx) 60vw, (max-width: 600px) 90vw, (max-width: 900px) 50vw, 380px"
        className="h-full"
      />
    ),
  }));

  return (
    <div className="bg-page text-ink">
      <SiteHeader />

      <main className="pt-16 pb-[58px] min-[1100px]:pt-[74px] min-[1100px]:pb-0">
        <PageHero
          photo="dosPistas"
          eyebrow={t("projects.hero.eyebrow")}
          title={t("projects.hero.h1")}
          sub={t("projects.hero.sub")}
          placement="proyectos"
          showCtas={false}
        />

        <Section>
          <ProjectsGallery
            items={items}
            groupLabel={t("projects.filtersLabel")}
            labels={{
              all: t("projects.filters.all"),
              padel: t("projects.filters.padel"),
              pickleball: t("projects.filters.pickleball"),
              obra: t("projects.filters.obra"),
            }}
          />
          <p className="mt-[18px] text-[13px] text-muted">{t("projects.note")}</p>
        </Section>

        <CtaBand
          eyebrow={t("ctaBand.eyebrow")}
          title={t("projects.cta.title")}
          sub={t("projects.cta.sub")}
          placement="cta_final"
        />
      </main>

      <SiteFooter />
      <StickyCta />
    </div>
  );
}
