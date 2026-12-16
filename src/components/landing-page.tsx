import { getTranslations } from "next-intl/server";
import { Check, ClipboardCheck, FileText, Volume2 } from "lucide-react";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StickyCta } from "@/components/sticky-cta";
import { HeroBadges, HeroNote, PageHero } from "@/components/page-hero";
import { SlabSection } from "@/components/slab-section";
import { BuyerCards, type BuyerItem } from "@/components/buyer-cards";
import { StepsList, type StepItem } from "@/components/steps-list";
import { ProjectsTeaser } from "@/components/projects-teaser";
import { GardenPlaceholder } from "@/components/garden-placeholder";
import { PromiseGrid } from "@/components/promise-grid";
import { FaqSection, type FaqItem } from "@/components/faq-section";
import { CtaBand } from "@/components/cta-band";
import { Section, SectionHeading } from "@/components/ui/section";
import { SpecRow } from "@/components/ui/spec-row";
import { claimBadges, guaranteeBadges } from "@/lib/claim-badges";
import type { Placement } from "@/lib/contact";

const CHECK_ICONS = [FileText, Volume2, ClipboardCheck];

/**
 * Landing de Ads por país. Cabecera y pie reducidos (sin menú; el logo lleva a
 * la home, salida discreta). Todo el texto propio vive en `landings.<id>.*`;
 * las secciones compartidas (solera, para quién, método, obras, compromisos)
 * reutilizan sus mensajes del idioma activo.
 */
export async function LandingPage({ id, placement }: { id: string; placement: Placement }) {
  const t = await getTranslations();
  const ns = `landings.${id}`;
  const badges = [...(t.raw(`${ns}.hero.badges`) as string[]), ...(await claimBadges())];
  const incluidos = t.raw(`${ns}.turnkey.items`) as string[];
  const checks = t.raw(`${ns}.checks.items`) as { title: string; desc: string }[];
  // Opcionales por país: su propio «para quién», una entradilla en «antes de
  // firmar» y el bloque de ayudas a clubes (Alemania).
  const buyersNs = t.has(`${ns}.buyers.title`) ? `${ns}.buyers` : "buyers";
  const checksIntro = t.has(`${ns}.checks.intro`) ? t(`${ns}.checks.intro`) : null;
  const funding = t.has(`${ns}.funding.title`)
    ? {
        eyebrow: t(`${ns}.funding.eyebrow`),
        title: t(`${ns}.funding.title`),
        text: t(`${ns}.funding.text`),
        listTitle: t(`${ns}.funding.listTitle`),
        rows: t.raw(`${ns}.funding.rows`) as { label: string; who: string }[],
      }
    : null;

  return (
    <div className="bg-page text-ink">
      <SiteHeader variant="landing" />

      <main className="pt-16 pb-[58px] min-[1100px]:pt-[74px] min-[1100px]:pb-0">
        <PageHero
          size="landing"
          photo="hero"
          eyebrow={t(`${ns}.hero.eyebrow`)}
          title={t(`${ns}.hero.h1`)}
          sub={t(`${ns}.hero.sub`)}
          placement={placement}
        >
          <HeroNote>{t(`${ns}.hero.note`)}</HeroNote>
          <HeroBadges items={badges} />
        </PageHero>

        {/* Clé en main: lo que un precio de kit no incluye */}
        <Section innerClassName="flex flex-wrap items-start gap-x-12 gap-y-6">
          <div className="min-w-0 flex-[1_1_340px]">
            <SectionHeading eyebrow={t(`${ns}.turnkey.eyebrow`)} title={t(`${ns}.turnkey.title`)} />
            <p className="mt-3.5 max-w-[460px] text-[15px] leading-[1.55] text-ink-2">{t(`${ns}.turnkey.intro`)}</p>
            <p className="mt-3 max-w-[460px] text-[13.5px] leading-[1.5] text-muted">{t(`${ns}.turnkey.note`)}</p>
          </div>
          <div className="min-w-0 flex-[1.2_1_440px] overflow-hidden rounded-[10px] border border-line bg-white max-[480px]:basis-full">
            <p className="font-display bg-dark px-4 py-3 text-xl font-bold uppercase text-white">
              {t(`${ns}.turnkey.listTitle`)}
            </p>
            <ul>
              {incluidos.map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-between gap-3 border-b border-line-soft px-4 py-[13px] last:border-0"
                >
                  <span className="flex items-center gap-3 text-[15px] font-semibold">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-acc/13 text-acc-ink">
                      <Check aria-hidden="true" className="size-[18px]" strokeWidth={2.5} />
                    </span>
                    {item}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-acc-ink">
                    {t(`${ns}.turnkey.included`)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <SlabSection />

        <BuyerCards
          eyebrow={t(`${buyersNs}.eyebrow`)}
          title={t(`${buyersNs}.title`)}
          intro={t(`${buyersNs}.intro`)}
          cta={t(`${buyersNs}.cta`)}
          items={t.raw(`${buyersNs}.items`) as BuyerItem[]}
        />

        {/* Avant de signer: urbanismo, ruido, terreno */}
        <Section>
          <SectionHeading
            eyebrow={t(`${ns}.checks.eyebrow`)}
            title={t(`${ns}.checks.title`)}
            intro={checksIntro}
          />
          <ul className="mt-4 grid gap-3.5 min-[900px]:grid-cols-3 min-[900px]:gap-[18px]">
            {checks.map((c, i) => {
              const Icon = CHECK_ICONS[i] ?? FileText;
              return (
                <li key={c.title} className="flex flex-col gap-2.5 rounded-[10px] border border-line bg-white p-[18px]">
                  <span className="flex size-11 items-center justify-center rounded-lg bg-acc/13 text-acc-ink">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="font-display text-xl font-bold uppercase leading-none">{c.title}</h3>
                  <p className="text-sm leading-[1.5] text-ink-2">{c.desc}</p>
                </li>
              );
            })}
          </ul>
        </Section>

        {funding ? (
          <Section tone="beige" innerClassName="flex flex-wrap items-start gap-x-12 gap-y-6">
            <div className="min-w-0 flex-[1_1_340px]">
              <SectionHeading eyebrow={funding.eyebrow} title={funding.title} />
              <p className="mt-3.5 max-w-[520px] text-[15px] leading-[1.55] text-ink-2">{funding.text}</p>
            </div>
            <div className="min-w-0 flex-[1_1_380px] rounded-[10px] border border-line bg-white px-[18px] pt-2 pb-3.5">
              <p className="font-display pt-2 pb-1 text-xl font-bold uppercase">{funding.listTitle}</p>
              {funding.rows.map((r) => (
                <SpecRow key={r.label} label={r.label} value={r.who} />
              ))}
            </div>
          </Section>
        ) : null}

        <StepsList
          eyebrow={t("steps.eyebrow")}
          title={t("steps.title")}
          items={t.raw("steps.items") as StepItem[]}
        />

        <ProjectsTeaser />

        <GardenPlaceholder badge={t("garden.badge")} title={t("garden.title")} text={t("garden.text")} />

        <PromiseGrid
          eyebrow={t("process.why.eyebrow")}
          title={t("process.why.title")}
          badges={await guaranteeBadges()}
        />

        <FaqSection
          eyebrow={t(`${ns}.faq.eyebrow`)}
          title={t(`${ns}.faq.title`)}
          items={t.raw(`${ns}.faq.items`) as FaqItem[]}
        />

        <CtaBand
          eyebrow={t("ctaBand.eyebrow")}
          title={t(`${ns}.cta.title`)}
          sub={t(`${ns}.cta.sub`)}
          placement={placement}
        />
      </main>

      <SiteFooter variant="landing" />
      <StickyCta />
    </div>
  );
}
