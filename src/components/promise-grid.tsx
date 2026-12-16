import { getTranslations } from "next-intl/server";
import { Camera, FileCheck, Layers, Users } from "lucide-react";

import { Section, SectionHeading } from "@/components/ui/section";

const ICONS = [FileCheck, Users, Layers, Camera];

interface PromiseItem {
  title: string;
  desc: string;
}

/**
 * Los 4 compromisos («Por qué nosotros» en Proceso, «Nuestros compromisos» en
 * Quiénes somos). Mismo texto en las dos páginas: vive en `promises.items`.
 * Los sellos de garantía solo se pintan si están confirmados.
 */
export async function PromiseGrid({
  eyebrow,
  title,
  badges = [],
  flushTop = false,
}: {
  eyebrow: string;
  title: string;
  badges?: string[];
  /** Sin padding superior, cuando sigue a otra sección del mismo fondo. */
  flushTop?: boolean;
}) {
  const t = await getTranslations("promises");
  const items = t.raw("items") as PromiseItem[];
  return (
    <Section innerClassName={flushTop ? "pt-0!" : undefined}>
      <SectionHeading eyebrow={eyebrow} title={title} />
      <ul className="grid min-[900px]:grid-cols-2 min-[900px]:gap-x-10">
        {items.map((it, i) => {
          const Icon = ICONS[i] ?? FileCheck;
          return (
            <li key={it.title} className="flex flex-col gap-2.5 border-b border-line-2 py-[22px]">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-acc/13 text-acc-ink">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h3 className="font-display text-xl font-bold uppercase leading-none">{it.title}</h3>
              <p className="text-sm leading-[1.5] text-ink-2">{it.desc}</p>
            </li>
          );
        })}
      </ul>
      {badges.length > 0 ? (
        <ul className="mt-[18px] flex flex-wrap gap-2">
          {badges.map((b) => (
            <li key={b} className="rounded-md border border-line bg-white px-2.5 py-[7px] text-[12.5px] font-semibold">
              {b}
            </li>
          ))}
        </ul>
      ) : null}
    </Section>
  );
}
