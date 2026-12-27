import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StickyCta } from "@/components/sticky-cta";
import { PageHero } from "@/components/page-hero";
import { FaqSection, type FaqItem } from "@/components/faq-section";
import { CtaBand } from "@/components/cta-band";
import { Section, SectionHeading } from "@/components/ui/section";
import { SpecRow } from "@/components/ui/spec-row";
import { Button } from "@/components/ui/button";
import { WhatsappIcon } from "@/components/icons";
import { WhatsAppLink } from "@/components/conversion/whatsapp-link";
import { JsonLdScript } from "@/components/json-ld";
import { migasJsonLd, servicioJsonLd } from "@/lib/structured-data";
import { rutaLocalizada } from "@/lib/metadata";
import { BLUR } from "@/lib/image-blur";
import { HALF_PORTRAIT_SIZES } from "@/lib/image-sizes";
import { PHOTOS, PORTRAIT_PHOTOS, type PhotoKey } from "@/lib/photos";
import { hasText } from "@/lib/claims";

interface Model {
  name: string;
  /** Mensaje de WhatsApp prerredactado para este modelo. */
  wa: string;
  /** Valor vacío = dato sin confirmar: la fila no se pinta. */
  specs: { label: string; value: string }[];
}

interface CompareRow {
  label: string;
  values: string[];
}

interface Material {
  title: string;
  /** Vacía si el dato no está confirmado: solo se pinta el título. */
  desc: string;
}

const CONFIG: Record<
  "padel" | "pickleball",
  { hero: PhotoKey; materials: PhotoKey[]; route: "/padel" | "/pickleball" }
> = {
  padel: {
    hero: "completaCristales",
    materials: ["obraLosa", "juntaCesped", "lineas", "panoramicaRural"],
    route: "/padel",
  },
  pickleball: {
    hero: "pickleball",
    materials: ["pickleball", "obraLosa", "lineas", "zonaIndustrial"],
    route: "/pickleball",
  },
};

/**
 * Página de servicio (pádel y pickleball) del diseño v2: hero → modelos con
 * ficha → comparativa (scroll lateral propio en móvil) → materiales →
 * cubiertas (solo pádel) → FAQ → banda de cierre. Sin precios.
 */
export async function ServicePage({ ns }: { ns: "padel" | "pickleball" }) {
  const t = await getTranslations(ns);
  const tc = await getTranslations();
  const locale = await getLocale();
  const cfg = CONFIG[ns];

  const models = t.raw("models.items") as Model[];
  const headers = t.raw("compare.headers") as string[];
  const rows = (t.raw("compare.rows") as CompareRow[]).filter((r) => r.values.some(hasText));
  const materials = t.raw("materials.items") as Material[];
  const hasCover = t.has("cover.title");

  const ruta = rutaLocalizada(locale, cfg.route);
  const datos = [
    servicioJsonLd({
      nombre: t("hero.h1"),
      descripcion: t("hero.sub"),
      url: ruta,
      imagen: PHOTOS[cfg.hero].src,
    }),
    migasJsonLd([
      { nombre: tc("nav.home"), url: rutaLocalizada(locale, "/") },
      { nombre: tc(`nav.${ns}`), url: ruta },
    ]),
  ];

  return (
    <div className="bg-page text-ink">
      <JsonLdScript data={datos} />
      <SiteHeader />

      <main className="pt-16 pb-[58px] min-[1100px]:pt-[74px] min-[1100px]:pb-0">
        <PageHero
          photo={cfg.hero}
          eyebrow={t("hero.eyebrow")}
          title={t("hero.h1")}
          sub={t("hero.sub")}
          waMessage={t("waMessage")}
        />

        {/* Modelos */}
        <Section tone="dark">
          <SectionHeading tone="dark" eyebrow={t("models.eyebrow")} title={t("models.title")} intro={t("models.intro")} />
          <ul className="mt-4 grid grid-cols-1 gap-4 min-[900px]:grid-cols-3 min-[900px]:gap-[22px]">
            {models.map((m) => (
              <li key={m.name} className="flex flex-col overflow-hidden rounded-[10px] border border-line bg-white text-ink">
                <div className="bg-dark px-4 py-3 text-white">
                  <h3 className="font-display text-xl font-bold uppercase">{m.name}</h3>
                </div>
                <div className="flex flex-auto flex-col px-4 pt-1.5 pb-3.5">
                  {m.specs.map((s) => (
                    <SpecRow key={s.label} label={s.label} value={s.value} />
                  ))}
                  <WhatsAppLink
                    placement="modelo"
                    mensaje={m.wa}
                    className="mt-auto flex min-h-11 items-center justify-end gap-1.5 pt-2.5 text-sm font-semibold text-acc-ink"
                  >
                    <WhatsappIcon className="size-4" />
                    {t("models.cta")}
                    <ChevronRight aria-hidden="true" className="size-4" />
                  </WhatsAppLink>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        {/* Comparativa: la tabla se desplaza dentro de su caja en móvil. */}
        <Section>
          <SectionHeading eyebrow={t("compare.eyebrow")} title={t("compare.title")} />
          <div
            className="mt-4 overflow-x-auto rounded-[10px] border border-line bg-white"
            tabIndex={0}
            role="region"
            aria-label={t("compare.title")}
          >
            <table className="w-full min-w-[640px] border-collapse">
              <thead>
                <tr className="bg-dark">
                  {headers.map((h, i) => (
                    <th
                      key={h}
                      scope="col"
                      className={
                        i === 0
                          ? "px-3.5 py-3 text-left text-[11px] font-bold uppercase tracking-[0.12em] text-on-dark-muted"
                          : "font-display px-3.5 py-3 text-left text-[17px] font-bold uppercase whitespace-nowrap text-white"
                      }
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label} className="border-t border-line">
                    <th scope="row" className="px-3.5 py-3 text-left text-[13.5px] font-semibold whitespace-nowrap text-ink-2">
                      {r.label}
                    </th>
                    {r.values.map((v, i) => (
                      <td key={i} className="px-3.5 py-3 text-sm font-semibold text-ink">
                        {hasText(v) ? v : <span aria-label={t("compare.unknown")}>—</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* Materiales */}
        <Section>
          <SectionHeading eyebrow={t("materials.eyebrow")} title={t("materials.title")} />
          <ul className="mt-4 grid grid-cols-2 gap-3 min-[900px]:grid-cols-4">
            {materials.map((m, i) => {
              const foto = PHOTOS[cfg.materials[i]];
              return (
                <li key={m.title} className="overflow-hidden rounded-[10px] border border-line bg-white">
                  <div className="relative aspect-square bg-beige">
                    <Image
                      src={foto.src}
                      alt={foto.alt}
                      fill
                      sizes={PORTRAIT_PHOTOS.has(cfg.materials[i]) ? HALF_PORTRAIT_SIZES : "(max-width: 900px) 50vw, 280px"}
                      quality={70}
                      placeholder="blur"
                      blurDataURL={BLUR[foto.src]}
                      className="object-cover"
                    />
                  </div>
                  <div className="px-[13px] pt-3 pb-3.5">
                    <h3 className="font-display mb-0.5 text-lg font-bold uppercase leading-none">{m.title}</h3>
                    {hasText(m.desc) ? (
                      <p className="text-[12.5px] leading-[1.45] text-ink-2">{m.desc}</p>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        </Section>

        {/* Cubiertas (solo pádel). Sin foto de cubierta propia todavía: no se
            muestra ningún marcador de imagen en producción. */}
        {hasCover ? (
          <Section tone="dark" id="cubiertas" className="scroll-mt-24">
            <SectionHeading tone="dark" eyebrow={t("cover.eyebrow")} title={t("cover.title")} intro={t("cover.desc")} />
            <Button
              variant="outline"
              asChild
              className="mt-4 w-full max-w-[460px] border-white/30!"
            >
              <WhatsAppLink placement="servicio" mensaje={t("cover.wa")}>
                <WhatsappIcon className="size-5" />
                {t("cover.cta")}
              </WhatsAppLink>
            </Button>
          </Section>
        ) : null}

        <FaqSection
          eyebrow={tc("home.faq.eyebrow")}
          title={tc("home.faq.title")}
          items={t.raw("faq.items") as FaqItem[]}
        />

        <CtaBand
          eyebrow={tc("ctaBand.eyebrow")}
          title={t("cta.title")}
          sub={t("cta.sub")}
          placement="cta_final"
          waMessage={t("waMessage")}
        />
      </main>

      <SiteFooter />
      <StickyCta />
    </div>
  );
}
