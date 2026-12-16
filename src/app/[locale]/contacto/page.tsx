import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";

import { SiteHeader } from "@/components/site-header";
import { islandMessages } from "@/lib/client-messages";
import { SiteFooter } from "@/components/site-footer";
import { StickyCta } from "@/components/sticky-cta";
import { WhatsappIcon } from "@/components/icons";
import { ContactoForm } from "@/components/contacto/form";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { WhatsAppLink } from "@/components/conversion/whatsapp-link";
import { PhoneLink } from "@/components/conversion/phone-link";
import { PhoneNumber } from "@/components/conversion/phone-number";
import { CLAIMS, hasText } from "@/lib/claims";
import { metadataPagina } from "@/lib/metadata";

const EMAIL = "info@padelalbufera.com";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });

  return metadataPagina({
    locale,
    ruta: "/contacto",
    title: `${t("meta.title")} | Pádel & Pickleball Albufera`,
    description: t("meta.description"),
  });
}

const cardCls =
  "flex min-h-[72px] items-center gap-3.5 rounded-[12px] border p-4 transition-colors";
const iconBoxCls = "flex size-11 shrink-0 items-center justify-center rounded-[10px]";
const cardTitleCls = "font-display text-[20px] font-bold uppercase leading-none";

export default async function ContactoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const tc = await getTranslations("common");

  // La dirección completa no se publica hasta que la empresa la confirme
  // (src/lib/claims.ts). Mientras, solo la localidad.
  const direccion = hasText(CLAIMS.fullAddress) ? CLAIMS.fullAddress : t("cards.addressValue");

  return (
    <div className="bg-page text-ink">
      <SiteHeader />

      <main className="pt-16 pb-[58px] min-[1100px]:pt-[74px] min-[1100px]:pb-0">
        <Section innerClassName="grid gap-x-10 gap-y-7 min-[900px]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <Eyebrow>{t("eyebrow")}</Eyebrow>
            <h1 className="font-display mt-2 text-[31px] font-bold uppercase leading-[0.95]">
              {t("title")}
            </h1>

            <ul className="mt-5 flex flex-col gap-2.5">
              <li>
                <WhatsAppLink
                  placement="contacto"
                  mensaje={tc("waMessage")}
                  className={`${cardCls} border-wa bg-wa text-wa-ink hover:bg-[#1FBF5B]`}
                >
                  <span className={`${iconBoxCls} bg-white/35`}>
                    <WhatsappIcon className="size-5" />
                  </span>
                  <span>
                    <span className={`${cardTitleCls} block`}>WhatsApp</span>
                    <span className="mt-1 block text-[14px] text-[#0B3D1F]">{t("cards.whatsappSub")}</span>
                  </span>
                </WhatsAppLink>
              </li>
              <li>
                <PhoneLink
                  placement="contacto"
                  className={`${cardCls} border-line bg-white hover:border-acc`}
                >
                  <span className={`${iconBoxCls} bg-acc/13 text-acc-ink`}>
                    <Phone className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className={`${cardTitleCls} block`}>{t("cards.phone")}</span>
                    <span className="mt-1 block text-[14px] text-ink-2">
                      <PhoneNumber /> · {t("cards.phoneHours")}
                    </span>
                  </span>
                </PhoneLink>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className={`${cardCls} border-line bg-white hover:border-acc`}>
                  <span className={`${iconBoxCls} bg-acc/13 text-acc-ink`}>
                    <Mail className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className={`${cardTitleCls} block`}>{t("cards.email")}</span>
                    <span className="mt-1 block break-words text-[14px] text-ink-2">{EMAIL}</span>
                  </span>
                </a>
              </li>
              <li>
                <div className={`${cardCls} border-line bg-white`}>
                  <span className={`${iconBoxCls} bg-acc/13 text-acc-ink`}>
                    <MapPin className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className={`${cardTitleCls} block`}>{t("cards.address")}</span>
                    <span className="mt-1 block text-[14px] text-ink-2">{direccion}</span>
                  </span>
                </div>
              </li>
            </ul>
          </div>

          <NextIntlClientProvider messages={await islandMessages("contact.prep", "conversion")}>
            <ContactoForm />
          </NextIntlClientProvider>
        </Section>
      </main>

      <SiteFooter />
      <StickyCta />
    </div>
  );
}
