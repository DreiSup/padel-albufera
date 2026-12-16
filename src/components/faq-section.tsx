import { ChevronDown } from "lucide-react";

import { Section, SectionHeading } from "@/components/ui/section";
import { hasText } from "@/lib/claims";

export interface FaqItem {
  q: string;
  a: string;
}

/** FAQ: fila de pregunta + chevron + separador fino, sin caja. Sin JS. */
export function FaqSection({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string;
  title: string;
  items: FaqItem[];
}) {
  const visibles = items.filter((f) => hasText(f.q) && hasText(f.a));
  return (
    <Section>
      <SectionHeading eyebrow={eyebrow} title={title} />
      {/* <details> nativo: cero JS. `name` hace que abrir una cierre la
          anterior (como el acordeón de antes) en los navegadores que lo
          soportan; en el resto simplemente pueden quedar varias abiertas. */}
      <div className="mt-2 max-w-[900px]">
        {visibles.map((f) => (
          <details key={f.q} name="faq" className="faq-item border-b border-[#E2DFD6]">
            <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-3 py-4 text-left text-[15.5px] font-semibold text-[#1A1C1E]">
              {f.q}
              <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-muted transition-[rotate] duration-200" />
            </summary>
            <p className="m-0 pb-4 text-[14.5px] leading-[1.55] text-[#565A5E]">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
