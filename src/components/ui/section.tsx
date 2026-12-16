import type { ReactNode } from "react";

import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/utils";

type Tone = "light" | "beige" | "dark";

/**
 * Banda de sección del diseño v2. El fondo ocupa todo el ancho; el contenido
 * va a 1200 px con 52×20 px de padding en móvil y 88×40 px desde 900 px.
 */
export function Section({
  tone = "light",
  id,
  className,
  innerClassName,
  children,
  "aria-labelledby": labelledBy,
}: {
  tone?: Tone;
  id?: string;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
  "aria-labelledby"?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        tone === "beige" && "bg-beige",
        tone === "dark" && "bg-dark text-white",
        className
      )}
    >
      <div className={cn("section-pad", innerClassName)}>{children}</div>
    </section>
  );
}

/**
 * Eyebrow + H2 (Barlow Condensed 31 px) + entradilla opcional.
 * El color de cada pieza sale del tono de la banda.
 */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "light",
  id,
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  tone?: Tone;
  id?: string;
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={className}>
      {eyebrow ? <Eyebrow tone={dark ? "dark" : "light"}>{eyebrow}</Eyebrow> : null}
      <h2
        id={id}
        className={cn(
          "font-display mt-2 text-[31px] font-bold uppercase leading-[0.95]",
          dark ? "text-white" : "text-ink"
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={cn(
            "mt-3.5 max-w-[740px] text-[15px] leading-[1.55]",
            dark ? "text-on-dark-2" : "text-ink-2"
          )}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
