import type { Metadata } from "next";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StickyCta } from "@/components/sticky-cta";
import { PageHero, HeroBadges, HeroNote } from "@/components/page-hero";
import { SlabSection } from "@/components/slab-section";
import { BuyerCards, type BuyerItem } from "@/components/buyer-cards";
import { StepsList, type StepItem } from "@/components/steps-list";
import { ProjectsTeaser } from "@/components/projects-teaser";
import { GardenPlaceholder } from "@/components/garden-placeholder";
import { FaqSection, type FaqItem } from "@/components/faq-section";
import { CtaBand } from "@/components/cta-band";
import { Section, SectionHeading } from "@/components/ui/section";
import { Link } from "@/i18n/navigation";
import { BLUR } from "@/lib/image-blur";
import { cardSizes } from "@/lib/image-sizes";
import { PHOTOS, type PhotoKey } from "@/lib/photos";
import { metadataPagina } from "@/lib/metadata";
import { claimBadges } from "@/lib/claim-badges";
import type { AppPathname } from "@/i18n/routing";

// Las tres tarjetas de «Qué construimos». Tipado contra el mapa de rutas.
const PRODUCTS: { photo: PhotoKey; href: AppPathname; hash?: string }[] = [
  { photo: "completaCristales", href: "/padel" },
  { photo: "pickleball", href: "/pickleball" },
  { photo: "panoramicaUrbana", href: "/padel", hash: "cubiertas" },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });

  return metadataPagina({
    locale,
    ruta: "/",
    title: `${t("hero.h1")} | Pádel & Pickleball Albufera`,
    description: t("hero.sub"),
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  const products = t.raw("home.products.items") as { title: string; desc: string }[];
  const badges = [...(t.raw("home.hero.badges") as string[]), ...(await claimBadges())];

  return (
    <div className="bg-page text-ink">
      <SiteHeader />

      <main className="pt-16 pb-[58px] min-[1100px]:pt-[74px] min-[1100px]:pb-0">
        <PageHero
          size="landing"
          photo="hero"
          eyebrow={t("home.hero.eyebrow")}
          title={t("home.hero.h1")}
          sub={t("home.hero.sub")}
        >
          <HeroNote>{t("home.hero.note")}</HeroNote>
          <HeroBadges items={badges} />
        </PageHero>

        <SlabSection />

        {/* Qué construimos */}
        <Section>
          <SectionHeading eyebrow={t("home.products.eyebrow")} title={t("home.products.title")} />
          <ul className="mt-4 grid grid-cols-1 gap-4 min-[900px]:grid-cols-3 min-[900px]:gap-[22px]">
            {products.map((c, i) => {
              const { photo, href, hash } = PRODUCTS[i];
              const img = PHOTOS[photo];
              return (
                <li key={c.title}>
                  <Link
                    href={hash ? { pathname: href, hash } : href}
                    className="block h-full overflow-hidden rounded-[10px] border border-line bg-white text-ink"
                  >
                    <div className="relative aspect-16/10 bg-beige">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes={cardSizes("380px")}
                        quality={70}
                        placeholder="blur"
                        blurDataURL={BLUR[img.src]}
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col gap-2.5 px-4 pt-4 pb-[18px]">
                      <h3 className="font-display text-[23px] font-bold uppercase leading-none">{c.title}</h3>
                      <p className="text-sm leading-[1.5] text-ink-2">{c.desc}</p>
                      <span className="flex items-center justify-end gap-1.5 border-t border-line-soft pt-[11px] text-sm font-semibold text-acc-ink">
                        {t("common.seeDetails")} <ChevronRight aria-hidden="true" className="size-4" />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Section>

        <BuyerCards
          eyebrow={t("buyers.eyebrow")}
          title={t("buyers.title")}
          intro={t("buyers.intro")}
          cta={t("buyers.cta")}
          items={t.raw("buyers.items") as BuyerItem[]}
        />

        <StepsList
          eyebrow={t("steps.eyebrow")}
          title={t("steps.title")}
          items={t.raw("steps.items") as StepItem[]}
        />

        <ProjectsTeaser />

        <GardenPlaceholder badge={t("garden.badge")} title={t("garden.title")} text={t("garden.text")} />

        <FaqSection
          eyebrow={t("home.faq.eyebrow")}
          title={t("home.faq.title")}
          items={t.raw("home.faq.items") as FaqItem[]}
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
