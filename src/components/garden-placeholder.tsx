import { Section } from "@/components/ui/section";

/**
 * Marcador «Próximamente: tu pista en tu jardín» (decisión DP5: solo
 * marcador, sin formulario ni subida de fotos hasta que se decida).
 */
export function GardenPlaceholder({
  badge,
  title,
  text,
}: {
  badge: string;
  title: string;
  text: string;
}) {
  return (
    <Section>
      <div className="flex flex-wrap items-center gap-[18px] rounded-[10px] border border-line bg-white p-5">
        <div
          aria-hidden="true"
          className="flex h-24 w-[132px] flex-none items-center justify-center rounded-lg bg-beige"
        >
          <div className="h-10 w-[74px] rounded border-2 border-dashed border-[#A7A399]" />
        </div>
        <div className="flex min-w-0 flex-[1_1_280px] flex-col items-start gap-2">
          <span className="rounded-md bg-beige px-2 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-ink-2">
            {badge}
          </span>
          <h2 className="font-display text-[26px] font-bold uppercase leading-[0.95]">{title}</h2>
          <p className="text-sm leading-[1.5] text-ink-2">{text}</p>
        </div>
      </div>
    </Section>
  );
}
