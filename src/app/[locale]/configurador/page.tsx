import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";

import { SiteHeader } from "@/components/site-header";
import { islandMessages } from "@/lib/client-messages";
import { SiteFooter } from "@/components/site-footer";
import { CtaBand } from "@/components/cta-band";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Configurador3D } from "@/components/configurador/configurador-3d";
import { BLUR } from "@/lib/image-blur";
import { alternatesDe } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "configurator" });

  return {
    title: t("meta.title"),
    description: t("meta.description"),
    alternates: alternatesDe(locale, "/configurador"),
  };
}

// Prueba social: una pista real en un jardín real vale más que cualquier render.
const OBRAS = [
  "/pista-padel-cristal-panoramica-rural.jpg",
  "/pista-padel-completa-cristales-exterior.jpg",
  "/pista-padel-cesped-verde-arboleda-nublado.jpg",
] as const;

// «plazo» (4–6 semanas) queda fuera: los plazos están sin confirmar
// (lib/claims.ts) y no se publican hasta que la empresa los dé.
const FAQS = ["licencia", "ruido", "espacio", "mantenimiento"] as const;

export default async function ConfiguradorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("configurator");
  const tc = await getTranslations();

  // Intro con el H1 (SEO, servido). Destaca la solera: es lo que separa a este
  // cliente de un montador de kits.
  const intro = (
    <div>
      <Eyebrow>{t("hero.eyebrow")}</Eyebrow>
      <h1 className="font-display mt-2 text-[31px] font-bold uppercase leading-[0.95] min-[1100px]:text-[38px]">
        {t.rich("hero.h1", {
          em: (chunks) => <em className="not-italic text-acc-ink">{chunks}</em>,
        })}
      </h1>
      <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.55] text-ink-2">
        {t("hero.sub")}
      </p>
      <p className="mt-3 border-l-[3px] border-acc pl-2.5 text-[13px] leading-[1.5] text-ink-2">
        {t("hero.solera")}
      </p>
    </div>
  );

  const social = (
    <section className="mt-10">
      <h2 className="font-display text-[22px] font-bold uppercase leading-none">
        {t("social.titulo")}
      </h2>
      <p className="mt-1 max-w-[46ch] text-[13.5px] text-muted">
        {t("social.sub")}
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {OBRAS.map((src, i) => (
          <div
            key={src}
            className={`relative aspect-[4/3] overflow-hidden rounded-[10px] bg-beige ${
              i === 0 ? "col-span-2" : ""
            }`}
          >
            <Image
              src={src}
              alt={t(`social.alt.${i}`)}
              fill
              sizes={
                i === 0
                  ? "(max-width: 1100px) and (min-resolution: 2.5dppx) 60vw, (max-width: 1100px) 90vw, 440px"
                  : "(max-width: 1100px) and (min-resolution: 2.5dppx) 30vw, (max-width: 1100px) 45vw, 220px"
              }
              quality={70}
              placeholder="blur"
              blurDataURL={BLUR[src]}
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );

  // FAQ en HTML servido (no cargada por JS): <details> nativo, para SEO y para
  // que el lead llegue con menos frenos.
  const faq = (
    <section className="mt-10">
      <h2 className="font-display text-[22px] font-bold uppercase leading-none">
        {t("faq.titulo")}
      </h2>
      <div className="mt-4 overflow-hidden rounded-[10px] border border-line bg-white">
        {FAQS.map((q) => (
          <details
            key={q}
            className="group border-b border-line-soft last:border-0 [&_summary::-webkit-details-marker]:hidden"
          >
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-[14.5px] font-semibold text-ink">
              {t(`faq.q.${q}`)}
              <span className="shrink-0 text-acc-ink transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="px-4 pb-4 text-[14px] leading-[1.6] text-ink-2">
              {t(`faq.a.${q}`)}
            </p>
          </details>
        ))}
      </div>
    </section>
  );

  return (
    <div className="bg-page text-ink">
      <SiteHeader />
      <main className="pt-16 min-[1100px]:pt-[74px]">
        <NextIntlClientProvider messages={await islandMessages("configurator", "conversion")}>
          <Configurador3D intro={intro} social={social} faq={faq} />
        </NextIntlClientProvider>
      </main>
      <CtaBand
        eyebrow={tc("ctaBand.eyebrow")}
        title={t("helpCta.title")}
        sub={t("helpCta.sub")}
        placement="cta_final"
      />
      <SiteFooter />
    </div>
  );
}
