import { Section, SectionHeading } from "@/components/ui/section";
import { CtaButtons } from "@/components/conversion/cta-buttons";
import type { Placement } from "@/lib/contact";

/** Banda oscura de cierre: «Presupuesto gratis» + WhatsApp y teléfono. */
export function CtaBand({
  eyebrow,
  title,
  sub,
  placement,
  waMessage,
}: {
  eyebrow: string;
  title: string;
  sub: string;
  placement: Placement;
  waMessage?: string;
}) {
  return (
    <Section tone="dark">
      <SectionHeading tone="dark" eyebrow={eyebrow} title={title} />
      <p className="mt-3 text-[15px] leading-[1.55] text-on-dark">{sub}</p>
      <CtaButtons placement={placement} waMessage={waMessage} className="mt-[18px]" />
    </Section>
  );
}
