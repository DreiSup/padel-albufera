import { Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Button } from "@/components/ui/button";
import { WhatsappIcon } from "@/components/icons";
import { WhatsAppLink } from "@/components/conversion/whatsapp-link";
import { PhoneLink } from "@/components/conversion/phone-link";
import { PhoneNumber } from "@/components/conversion/phone-number";
import type { Placement } from "@/lib/contact";
import { cn } from "@/lib/utils";

/**
 * Pareja de CTA del diseño v2: WhatsApp (verde, primario) + teléfono.
 * El teléfono es contorno blanco sobre oscuro/foto y relleno oscuro sobre
 * claro. Ambos pasan por WhatsAppLink / PhoneLink, así que miden
 * `whatsapp_click` / `phone_click` con su placement y llevan el ref_code.
 *
 * Columna en móvil, fila desde 900 px, 640 px de ancho máximo.
 */
export async function CtaButtons({
  placement,
  tone = "dark",
  waMessage,
  className,
}: {
  placement: Placement;
  tone?: "dark" | "light";
  /** Mensaje prerredactado. Por defecto, el genérico del idioma. */
  waMessage?: string;
  className?: string;
}) {
  const t = await getTranslations("common");
  return (
    <div
      className={cn(
        "flex max-w-[640px] flex-col gap-2.5 min-[900px]:flex-row",
        className
      )}
    >
      <Button variant="whatsapp" asChild className="flex-auto">
        <WhatsAppLink placement={placement} mensaje={waMessage}>
          <WhatsappIcon className="size-5" />
          {t("writeWhatsapp")}
        </WhatsAppLink>
      </Button>
      <Button variant={tone === "dark" ? "outline" : "dark"} asChild className="flex-auto">
        <PhoneLink placement={placement}>
          <Phone aria-hidden="true" />
          <span>
            {t("call")} · <PhoneNumber />
          </span>
        </PhoneLink>
      </Button>
    </div>
  );
}
