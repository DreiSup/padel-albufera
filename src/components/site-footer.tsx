import Image from "next/image";
import { Clock, ShieldCheck } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { siteLocale } from "@/i18n/routing";
import { PreferencesLink } from "@/components/consent/preferences-link";
import { NAV_ROUTES } from "@/lib/site";
import { CLAIMS, hasText } from "@/lib/claims";
import { LOGO_SIZES } from "@/lib/image-sizes";
import { WhatsAppLink } from "@/components/conversion/whatsapp-link";
import { PhoneLink } from "@/components/conversion/phone-link";
import { PhoneNumber } from "@/components/conversion/phone-number";

function Divider() {
  return <div className="my-6 h-px bg-dark-card-2" />;
}

function FootHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display m-0 mb-3 text-[17px] font-bold uppercase tracking-[0.03em] text-white">
      {children}
    </h2>
  );
}

/**
 * Pie del diseño v2: empresa, navegación, contacto, zonas y enlaces legales.
 * Los sellos (garantía, años) y la dirección completa solo salen cuando el
 * dato está confirmado en lib/claims.ts.
 *
 * `variant="landing"` (landings de país) quita la navegación: solo empresa,
 * contacto y legales, como en el diseño.
 */
export async function SiteFooter({ variant = "full" }: { variant?: "full" | "landing" }) {
  const t = await getTranslations();
  // Las legales existen solo en la web completa (es/fr/en).
  // `locale` solo si cambia de idioma: si no, next-intl fuerza /es y redirige.
  const locale = await getLocale();
  const legalLocale = siteLocale(locale) === locale ? undefined : siteLocale(locale);
  const responseTime = t("footer.responseTime");
  const badges = [
    CLAIMS.warrantyYears !== null
      ? { icon: ShieldCheck, text: t("footer.badgeWarranty", { years: CLAIMS.warrantyYears }) }
      : null,
    CLAIMS.yearsExperience !== null
      ? { icon: Clock, text: t("footer.badgeYears", { years: CLAIMS.yearsExperience }) }
      : null,
  ].filter((b) => b !== null);

  return (
    <footer className="bg-footer text-[#A9ADB0]">
      <div className="px-5 pt-12 pb-10 min-[900px]:mx-auto min-[900px]:max-w-[1200px] min-[900px]:px-10">
        <span className="inline-block rounded-lg bg-page px-3.5 py-2.5">
          <Image
            src="/logo.webp"
            alt="Pádel & Pickleball Albufera"
            width={140}
            height={34}
            sizes={LOGO_SIZES}
            quality={70}
            style={{ height: 34, width: "auto" }}
          />
        </span>
        <p className="mt-3 text-sm font-semibold leading-[1.8] text-[#D8D6CF]">
          {t(variant === "landing" ? "footer.taglineLanding" : "footer.tagline")}
        </p>
        <p className="text-sm leading-[1.8]">
          Pavimentos Albufera S.L.
          <br />
          CIF B02882090
          <br />
          {CLAIMS.fullAddress ?? t("footer.city")}
        </p>

        {variant === "full" ? (
          <>
            <Divider />
            <FootHeading>{t("footer.navTitle")}</FootHeading>
            <p className="text-sm leading-[1.8]">
              {NAV_ROUTES.map((link, i) => (
                <span key={link.key}>
                  <Link href={link.href} className="text-[#A9ADB0] hover:text-white">
                    {t(link.key === "process" ? "nav.processShort" : `nav.${link.key}`)}
                  </Link>
                  {i < NAV_ROUTES.length - 1 ? " · " : ""}
                </span>
              ))}
            </p>
          </>
        ) : null}

        <Divider />
        <FootHeading>{t("footer.contactTitle")}</FootHeading>
        <p className="text-sm leading-[1.8]">
          <PhoneLink placement="footer" className="text-[#D8D6CF] underline underline-offset-2">
            <PhoneNumber />
          </PhoneLink>
          <br />
          <WhatsAppLink placement="footer" className="text-[#D8D6CF] underline underline-offset-2">
            {t("footer.whatsapp")}
          </WhatsAppLink>
          {hasText(responseTime) ? <span> · {responseTime}</span> : null}
          <br />
          <a href="mailto:info@padelalbufera.com" className="text-[#D8D6CF] underline underline-offset-2">
            info@padelalbufera.com
          </a>
          <br />
          {t("footer.hours")}
        </p>

        {variant === "full" ? (
          <>
            <Divider />
            <FootHeading>{t("footer.zonesTitle")}</FootHeading>
            <p className="text-sm leading-[1.8]">
              {(t.raw("footer.zones") as string[]).map((z, i, arr) => (
                <span key={z}>
                  {z}
                  {i < arr.length - 1 ? <br /> : null}
                </span>
              ))}
            </p>
          </>
        ) : null}

        {badges.length > 0 ? (
          <>
            <Divider />
            <div className="flex max-w-[520px] flex-col gap-2">
              {badges.map(({ icon: Icon, text }) => (
                <span
                  key={text}
                  className="flex items-center gap-2 rounded-md border border-[#2B3034] px-2.5 py-2 text-[12.5px] font-semibold text-[#D8D6CF]"
                >
                  <Icon aria-hidden="true" className="size-5 text-acc" /> {text}
                </span>
              ))}
            </div>
          </>
        ) : null}

        <Divider />
        {/* #8A8E92 y no el #6A6E72 del diseño: sobre #0F1113 este último no
            llega a AA (3,7:1) en 12 px. */}
        <p className="text-xs leading-[2] text-[#8A8E92]">
          {t.rich("footer.legal", {
            privacidad: (chunks) => (
              <Link href="/politica-privacidad" locale={legalLocale} prefetch={false} className="underline underline-offset-2 hover:text-[#A9ADB0]">
                {chunks}
              </Link>
            ),
            cookies: (chunks) => (
              <Link href="/politica-cookies" locale={legalLocale} prefetch={false} className="underline underline-offset-2 hover:text-[#A9ADB0]">
                {chunks}
              </Link>
            ),
          })}
          {" · "}
          {/* Revocar tiene que costar los mismos clics que aceptar. */}
          <PreferencesLink className="min-h-6 cursor-pointer underline underline-offset-2 hover:text-[#A9ADB0]" />
        </p>
      </div>
    </footer>
  );
}
