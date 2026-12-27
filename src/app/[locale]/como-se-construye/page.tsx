import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StickyCta } from "@/components/sticky-cta";
import { PageHero } from "@/components/page-hero";
import { CtaBand } from "@/components/cta-band";
import { Section, SectionHeading } from "@/components/ui/section";
import { BLUR } from "@/lib/image-blur";
import { cardSizes } from "@/lib/image-sizes";
import { alternatesDe } from "@/lib/metadata";
import { hasText } from "@/lib/claims";
import { PHOTOS, type PhotoKey } from "@/lib/photos";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "construction" });

  return {
    title: t("meta.title"),
    description: t("meta.description"),
    alternates: alternatesDe(locale, "/como-se-construye"),
  };
}

// Una foto real por fase. La fase 1 (replanteo y movimiento de tierras) aún
// no tiene foto propia: en desarrollo se ve el hueco; en producción la fase
// sale sin foto, a ancho completo. Nunca una foto de otra fase o de stock.
const FOTOS_FASE: (PhotoKey | null)[] = [
  null,
  "obraLosa",
  "obraNoche",
  "panoramicaRural",
  "cespedAtardecer",
  "lineaCentralNoche",
];

interface Fase {
  title: string;
  desc: string;
  /** Duración de la fase: vacía hasta que la empresa la confirme. */
  duration: string;
}

export default async function ComoSeConstruyePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("construction");
  const tc = await getTranslations();
  const fases = t.raw("phases.items") as Fase[];
  const dev = process.env.NODE_ENV === "development";

  return (
    <div className="bg-page text-ink">
      <SiteHeader />

      <main className="pt-16 pb-[58px] min-[1100px]:pt-[74px] min-[1100px]:pb-0">
        <PageHero
          photo="obraNoche"
          eyebrow={t("hero.eyebrow")}
          title={t("hero.h1")}
          sub={t("hero.sub")}
          placement="como_se_construye"
        />

        <Section>
          <SectionHeading eyebrow={t("phases.eyebrow")} title={t("phases.title")} />
          <ol className="mt-2">
            {fases.map((f, i) => {
              const key = FOTOS_FASE[i];
              const foto = key ? PHOTOS[key] : null;
              const conHueco = !foto && dev;
              return (
                <li
                  key={f.title}
                  className="grid grid-cols-1 items-center gap-x-10 gap-y-[22px] border-b border-line-2 py-7 min-[900px]:grid-cols-2"
                >
                  {foto ? (
                    <div className="relative aspect-4/3 overflow-hidden rounded-[10px] bg-beige">
                      <Image
                        src={foto.src}
                        alt={foto.alt}
                        fill
                        sizes={cardSizes("560px")}
                        quality={70}
                        placeholder="blur"
                        blurDataURL={BLUR[foto.src]}
                        className="object-cover"
                      />
                    </div>
                  ) : conHueco ? (
                    <div className="flex aspect-4/3 items-center justify-center rounded-[10px] bg-beige text-[13px] text-muted">
                      [DEV] Foto de replanteo y movimiento de tierras: pendiente
                    </div>
                  ) : null}
                  <div
                    className={
                      foto || conHueco
                        ? "flex flex-col items-start gap-2"
                        : "flex flex-col items-start gap-2 min-[900px]:col-span-2 min-[900px]:max-w-[740px]"
                    }
                  >
                    <span aria-hidden="true" className="font-display text-[40px] font-bold leading-[0.9] text-acc-ink">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-[26px] font-bold uppercase leading-none">{f.title}</h3>
                    <p className="text-[15px] leading-[1.55] text-ink-2">{f.desc}</p>
                    {hasText(f.duration) ? (
                      <span className="text-[12.5px] font-semibold text-acc-ink">{f.duration}</span>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
        </Section>

        <CtaBand
          eyebrow={tc("ctaBand.eyebrow")}
          title={t("cta.title")}
          sub={t("cta.sub")}
          placement="como_se_construye"
        />
      </main>

      <SiteFooter />
      <StickyCta />
    </div>
  );
}
