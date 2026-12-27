import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StickyCta } from "@/components/sticky-cta";
import { PageHero } from "@/components/page-hero";
import { PromiseGrid } from "@/components/promise-grid";
import { CtaBand } from "@/components/cta-band";
import { Section, SectionHeading } from "@/components/ui/section";
import { SpecRow } from "@/components/ui/spec-row";
import { BLUR } from "@/lib/image-blur";
import { cardSizes } from "@/lib/image-sizes";
import { CLAIMS, hasText } from "@/lib/claims";
import { metadataPagina } from "@/lib/metadata";
import { PHOTOS } from "@/lib/photos";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });

  return metadataPagina({
    locale,
    ruta: "/sobre-nosotros",
    title: `${t("hero.h1")} | Pádel & Pickleball Albufera`,
    description: t("hero.sub"),
  });
}

export default async function SobreNosotrosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const foto = PHOTOS.equipo;
  const teamNames = t("about.story.teamNames");

  // Cifras: solo las confirmadas en lib/claims.ts. Hoy ninguna, así que la
  // banda entera no se pinta.
  const stats = [
    { value: CLAIMS.yearsExperience, label: t("about.stats.years") },
    { value: CLAIMS.projectsDelivered, label: t("about.stats.projects") },
    { value: CLAIMS.teamSize, label: t("about.stats.team") },
    { value: CLAIMS.countries, label: t("about.stats.countries") },
  ].filter((s): s is { value: number; label: string } => s.value !== null);

  return (
    <div className="bg-page text-ink">
      <SiteHeader />

      <main className="pt-16 pb-[58px] min-[1100px]:pt-[74px] min-[1100px]:pb-0">
        <PageHero
          photo="panoramicaUrbana"
          eyebrow={t("about.hero.eyebrow")}
          title={t("about.hero.h1")}
          sub={t("about.hero.sub")}
          placement="sobre_nosotros"
          showCtas={false}
        />

        <Section innerClassName="grid items-center gap-x-12 gap-y-7 min-[900px]:grid-cols-2">
          <div>
            <SectionHeading eyebrow={t("about.story.eyebrow")} title={t("about.story.title")} />
            <p className="mt-3.5 text-[15px] leading-[1.6] text-ink-2">{t("about.story.p1")}</p>
            <p className="mt-3 text-[15px] leading-[1.6] text-ink-2">{t("about.story.p2")}</p>
          </div>
          <figure>
            <div className="relative aspect-4/3 overflow-hidden rounded-[10px] bg-beige">
              <Image
                src={foto.src}
                alt={foto.alt}
                fill
                sizes={cardSizes("556px")}
                quality={70}
                placeholder="blur"
                blurDataURL={BLUR[foto.src]}
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-[13px] text-muted">
              {t("about.story.caption")}
              {hasText(teamNames) ? ` ${teamNames}` : null}
            </figcaption>
          </figure>
        </Section>

        {stats.length > 0 ? (
          <Section tone="dark" innerClassName="min-[900px]:py-14">
            <dl className="grid grid-cols-2 gap-7 min-[900px]:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse gap-1.5">
                  <dt className="text-xs font-bold uppercase tracking-[0.1em] text-on-dark-muted">{s.label}</dt>
                  <dd className="font-display text-[54px] font-bold leading-[0.9] text-white">{s.value}</dd>
                </div>
              ))}
            </dl>
          </Section>
        ) : null}

        <PromiseGrid eyebrow={t("about.commitments.eyebrow")} title={t("about.commitments.title")} />

        <Section innerClassName="pt-0!" aria-labelledby="datos-empresa">
          <h2 id="datos-empresa" className="sr-only">{t("about.company.label")}</h2>
          <div className="max-w-[720px] rounded-[10px] border border-line bg-white px-[18px] pt-2 pb-3.5">
            <SpecRow label={t("about.company.legalName")} value="Pavimentos Albufera S.L." />
            <SpecRow label={t("about.company.cif")} value="B02882090" />
            <SpecRow label={t("about.company.seat")} value={t("about.company.seatValue")} />
            <SpecRow label={t("about.company.address")} value={CLAIMS.fullAddress ?? undefined} />
            <SpecRow label={t("about.company.brands")} value="Pavimentos Albufera · Pádel & Pickleball Albufera" />
          </div>
        </Section>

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
