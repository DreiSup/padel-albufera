import { FileText, KeyRound, MapPin, Wrench } from "lucide-react";

import { Section, SectionHeading } from "@/components/ui/section";
import { hasText } from "@/lib/claims";

const ICONS = [MapPin, FileText, Wrench, KeyRound];

export interface StepItem {
  title: string;
  desc: string;
  /** Duración de la fase. Vacía hasta que la empresa la confirme. */
  duration: string;
}

/** «4 pasos, un solo responsable». */
export function StepsList({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string;
  title: string;
  items: StepItem[];
}) {
  return (
    <Section>
      <SectionHeading eyebrow={eyebrow} title={title} />
      <ol className="mt-2">
        {items.map((s, i) => {
          const Icon = ICONS[i] ?? MapPin;
          return (
            <li key={s.title} className="flex gap-4 border-b border-line-2 py-5">
              <span
                aria-hidden="true"
                className="font-display w-[50px] shrink-0 text-[40px] font-bold leading-[0.9] text-acc-ink"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <Icon aria-hidden="true" className="mt-[3px] size-[22px] shrink-0 text-acc-ink" />
              <div className="flex flex-col items-start gap-1">
                <h3 className="font-display text-xl font-bold uppercase leading-none">{s.title}</h3>
                <p className="text-sm leading-[1.5] text-ink-2">{s.desc}</p>
                {hasText(s.duration) ? (
                  <span className="text-[12.5px] font-semibold text-acc-ink">{s.duration}</span>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
