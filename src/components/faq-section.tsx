import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Section, SectionHeading } from "@/components/ui/section";
import { hasText } from "@/lib/claims";

export interface FaqItem {
  q: string;
  a: string;
}

/** FAQ: fila de pregunta + chevron + separador fino, sin caja. */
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
      <Accordion type="single" collapsible className="mt-2 max-w-[900px]">
        {visibles.map((f, i) => (
          <AccordionItem key={f.q} value={`faq-${i}`}>
            <AccordionTrigger>{f.q}</AccordionTrigger>
            <AccordionContent>{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  );
}
