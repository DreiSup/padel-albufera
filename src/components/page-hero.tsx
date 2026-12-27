import Image from "next/image";
import type { ReactNode } from "react";

import { Eyebrow } from "@/components/ui/eyebrow";
import { CtaButtons } from "@/components/conversion/cta-buttons";
import type { Placement } from "@/lib/contact";
import { heroSizes } from "@/lib/image-sizes";
import { PHOTOS, PORTRAIT_PHOTOS, type PhotoKey } from "@/lib/photos";
import { cn } from "@/lib/utils";

/**
 * Hero con foto del diseño v2. Una foto fija con `priority` (marca el LCP de
 * la ruta: es la ÚNICA imagen con priority de cada página), degradado CSS
 * encima y los dos CTA visibles sin scroll en móvil.
 *
 * - `landing` (home y landings): 720/760 px de alto, H1 43/66 px.
 * - `page` (resto de páginas): 420/540 px, H1 38/58 px.
 */
export function PageHero({
  photo,
  eyebrow,
  title,
  sub,
  size = "page",
  placement = "hero",
  waMessage,
  showCtas = true,
  children,
}: {
  photo: PhotoKey;
  eyebrow: ReactNode;
  title: ReactNode;
  sub?: ReactNode;
  size?: "landing" | "page";
  placement?: Placement;
  waMessage?: string;
  showCtas?: boolean;
  /** Nota y sellos bajo los CTA. */
  children?: ReactNode;
}) {
  const img = PHOTOS[photo];
  const landing = size === "landing";
  return (
    <section
      className={cn(
        "relative flex overflow-hidden bg-dark",
        landing ? "min-h-[720px] min-[900px]:min-h-[760px]" : "min-h-[420px] min-[900px]:min-h-[540px]"
      )}
    >
      <Image
        src={img.src}
        alt={img.alt}
        fill
        priority
        // En Next 16 `priority` solo precarga; sin esto baja con prioridad «Low».
        fetchPriority="high"
        sizes={landing ? "100vw" : heroSizes(PORTRAIT_PHOTOS.has(photo))}
        quality={70}
        className={cn("object-cover", landing && "animate-hero-zoom")}
      />
      <div aria-hidden="true" className="hero-overlay absolute inset-0" />
      <div
        className={cn(
          "relative mx-auto mt-auto flex w-full max-w-[1200px] flex-col",
          landing
            ? "gap-3.5 px-5 pb-7 min-[900px]:gap-[18px] min-[900px]:px-10 min-[900px]:pb-[68px]"
            : "gap-3.5 px-5 pb-[26px] min-[900px]:gap-[18px] min-[900px]:px-10 min-[900px]:pb-14"
        )}
      >
        <Eyebrow tone="photo">{eyebrow}</Eyebrow>
        <h1
          className={cn(
            "font-display max-w-[880px] font-bold uppercase text-white",
            // El tamaño va ANTES que el interlineado: tailwind-merge elimina un
            // leading-* anterior a un text-[…].
            landing ? "text-[43px] min-[900px]:text-[66px]" : "text-[38px] min-[900px]:text-[58px]",
            "leading-[0.95]"
          )}
        >
          {title}
        </h1>
        {sub ? (
          <p
            className={cn(
              "max-w-[640px] text-on-dark",
              landing ? "text-[15.5px] min-[900px]:text-[19px]" : "text-[15px] min-[900px]:text-[19px]",
              "leading-[1.5]"
            )}
          >
            {sub}
          </p>
        ) : null}
        {showCtas ? <CtaButtons placement={placement} waMessage={waMessage} /> : null}
        {children}
      </div>
    </section>
  );
}

/** Nota con punto verde bajo los CTA del hero («Respuesta en…»). */
export function HeroNote({ children }: { children: ReactNode }) {
  return (
    <p className="flex flex-wrap items-center gap-2 text-[13px] text-on-dark">
      <span aria-hidden="true" className="inline-block size-2 rounded-full bg-acc" />
      {children}
    </p>
  );
}

/** Sellos del hero. Solo textos confirmados: el llamador filtra los vacíos. */
export function HeroBadges({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((b) => (
        <li
          key={b}
          className="rounded-md border border-white/30 bg-black/40 px-[9px] py-[5px] text-[11.5px] font-semibold text-[#E8E6E0] min-[900px]:text-[12.5px]"
        >
          {b}
        </li>
      ))}
    </ul>
  );
}
