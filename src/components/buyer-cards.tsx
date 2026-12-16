import { Building2, ChevronRight, House, Landmark, Tent, Trophy, Users, type LucideIcon } from "lucide-react";

import { Section, SectionHeading } from "@/components/ui/section";
import { WhatsappIcon } from "@/components/icons";
import { WhatsAppLink } from "@/components/conversion/whatsapp-link";

const ICONS: Record<string, LucideIcon> = {
  camping: Tent,
  club: Users,
  tennis: Trophy,
  villa: House,
  hotel: Building2,
  municipality: Landmark,
};

export interface BuyerItem {
  /** camping · club · tennis · villa · hotel · municipality */
  icon: string;
  title: string;
  desc: string;
  /** Mensaje de WhatsApp prerredactado para este tipo de cliente. */
  wa: string;
}

/** «Para quién»: una tarjeta por tipo de cliente, cada una con su WhatsApp. */
export function BuyerCards({
  eyebrow,
  title,
  intro,
  cta,
  items,
  tone = "light",
}: {
  eyebrow: string;
  title: string;
  intro: string;
  cta: string;
  items: BuyerItem[];
  tone?: "light" | "beige";
}) {
  const cols =
    items.length >= 5 ? "min-[900px]:grid-cols-5" : items.length === 4 ? "min-[900px]:grid-cols-4" : "min-[900px]:grid-cols-3";
  return (
    <Section tone={tone}>
      <SectionHeading eyebrow={eyebrow} title={title} intro={intro} />
      <ul className={`mt-4 grid grid-cols-1 gap-4 min-[900px]:gap-[22px] ${cols}`}>
        {items.map((b) => {
          const Icon = ICONS[b.icon] ?? Users;
          return (
            <li
              key={b.title}
              className="flex flex-col gap-2.5 rounded-[10px] border border-line bg-white px-4 pt-4 pb-3.5"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-acc/13 text-acc-ink">
                <Icon aria-hidden="true" className="size-[22px]" />
              </span>
              <h3 className="font-display text-[23px] font-bold uppercase leading-none">{b.title}</h3>
              <p className="flex-auto text-sm leading-[1.5] text-ink-2">{b.desc}</p>
              <WhatsAppLink
                placement="para_quien"
                mensaje={b.wa}
                className="flex min-h-11 items-center justify-end gap-1.5 border-t border-line-soft pt-1 text-sm font-semibold text-acc-ink"
              >
                <WhatsappIcon className="size-4" />
                {cta}
                <ChevronRight aria-hidden="true" className="size-4" />
              </WhatsAppLink>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
