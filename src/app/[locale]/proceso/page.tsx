import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StickyCta } from "@/components/sticky-cta";
import { PageHero } from "@/components/page-hero";
import { StepsList, type StepItem } from "@/components/steps-list";
import { PromiseGrid } from "@/components/promise-grid";
import { CtaBand } from "@/components/cta-band";
import { guaranteeBadges } from "@/lib/claim-badges";
import { metadataPagina } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "process" });

  return metadataPagina({
    locale,
    ruta: "/proceso",
    title: `${t("hero.h1")} | Pádel & Pickleball Albufera`,
    description: t("hero.sub"),
  });
}

export default async function ProcesoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <div className="bg-page text-ink">
      <SiteHeader />

      <main className="pt-16 pb-[58px] min-[1100px]:pt-[74px] min-[1100px]:pb-0">
        <PageHero
          photo="tresPistas"
          eyebrow={t("process.hero.eyebrow")}
          title={t("process.hero.h1")}
          sub={t("process.hero.sub")}
          placement="proceso"
        />

        <StepsList
          eyebrow={t("steps.eyebrow")}
          title={t("steps.title")}
          items={t.raw("steps.items") as StepItem[]}
        />

        <PromiseGrid
          eyebrow={t("process.why.eyebrow")}
          title={t("process.why.title")}
          badges={await guaranteeBadges()}
          flushTop
        />

        <CtaBand
          eyebrow={t("ctaBand.eyebrow")}
          title={t("home.cta.title")}
          sub={t("home.cta.sub")}
          placement="cta_final"
        />
      </main>

      <SiteFooter />
      <StickyCta />
    </div>
  );
}
