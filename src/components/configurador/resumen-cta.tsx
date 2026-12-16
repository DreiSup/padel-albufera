import { Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { WhatsappIcon } from "@/components/icons";
import { referencia, type Tr } from "@/lib/configurador/mensaje";
import type { Estado } from "@/lib/configurador/estado";
import { PhoneNumber } from "@/components/conversion/phone-number";
import { PhoneLink } from "@/components/conversion/phone-link";

interface ResumenProps {
  estado: Estado;
  t: Tr;
  waHref: string;
  onWhatsapp: () => void;
}

// Cerrar el círculo: "esta es tu pista, pregúntanos por ella". El mensaje de
// WhatsApp llega ya redactado con toda la configuración; el usuario puede
// editarlo antes de enviar.
export function ResumenCta({ estado, t, waHref, onWhatsapp }: ResumenProps) {
  return (
    <section className="mt-10 rounded-[12px] bg-dark p-6 text-white">
      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-acc">
        {t("resumen.eyebrow", { ref: referencia(estado) })}
      </span>
      <h2 className="font-display mt-2 text-[26px] font-bold uppercase leading-[0.95]">
        {t("resumen.titulo")}
      </h2>
      <p className="mt-2 max-w-[46ch] text-[14px] leading-[1.55] text-on-dark">
        {t("resumen.sub")}
      </p>

      <div className="mt-5 flex flex-col gap-2.5 min-[560px]:flex-row">
        <Button variant="whatsapp" size="wrap" asChild className="min-[560px]:flex-1">
          <a href={waHref} onClick={onWhatsapp} target="_blank" rel="noopener noreferrer">
            <WhatsappIcon className="size-5" />
            {t("resumen.whatsapp")}
          </a>
        </Button>
        <Button variant="outline" size="wrap" asChild className="min-[560px]:flex-1">
          <PhoneLink placement="configurador">
            <Phone className="size-5" />
            {t("resumen.telefono")} · <PhoneNumber />
          </PhoneLink>
        </Button>
      </div>
      <p className="mt-3 text-[12.5px] leading-[1.5] text-on-dark-2">{t("resumen.note")}</p>
    </section>
  );
}
