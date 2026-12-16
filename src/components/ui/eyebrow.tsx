import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Línea pequeña sobre los títulos («eyebrow») del diseño v2: 11 px, 700,
 * versalitas con tracking 0.16em y una raya verde de 16 × 3 px delante.
 *
 * - `light`: sobre fondo claro, texto #0A7A3C (el verde que pasa AA).
 * - `dark`: sobre banda oscura, texto #17C05F.
 * - `photo`: sobre la foto del hero, texto #D2F7DF con sombra para leerse
 *   sobre cualquier zona de la imagen.
 */
export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark" | "photo";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em]",
        tone === "light" && "text-acc-ink",
        tone === "dark" && "text-acc",
        tone === "photo" && "text-hero-eyebrow [text-shadow:0_1px_3px_rgba(0,0,0,0.7)]",
        className
      )}
    >
      <span aria-hidden="true" className="inline-block h-[3px] w-4 shrink-0 bg-acc" />
      {children}
    </span>
  );
}
