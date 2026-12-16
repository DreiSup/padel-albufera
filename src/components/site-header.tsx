"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { LanguageSwitcher } from "@/components/language-switcher";
import { NavMoreMenu } from "@/components/nav-more-menu";
import { WhatsappIcon } from "@/components/icons";
import { Link, usePathname } from "@/i18n/navigation";
import { siteLocale } from "@/i18n/routing";
import { NAV_ROUTES, PRIMARY_NAV_ROUTES } from "@/lib/site";
import { WhatsAppLink } from "@/components/conversion/whatsapp-link";
import { PhoneLink } from "@/components/conversion/phone-link";
import { PhoneNumber } from "@/components/conversion/phone-number";
import { cn } from "@/lib/utils";

const ICON_BOX =
  "flex size-11 items-center justify-center rounded-lg border-[1.5px] border-field bg-white text-ink";

/**
 * Cabecera fija del diseño v2.
 *
 * - `full` (por defecto): navegación completa, menú «Más», idioma y
 *   «Presupuesto gratis». En móvil: logo + teléfono + menú (sheet).
 * - `landing`: cabecera reducida de las landings de país: logo + teléfono +
 *   WhatsApp, sin navegación. El logo SÍ enlaza a la home: la landing no es un
 *   callejón sin salida, pero la salida no compite con los CTA.
 */
export function SiteHeader({ variant = "full" }: { variant?: "full" | "landing" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const t = useTranslations();
  // En una landing de "de"/"nl" el logo lleva a la home en inglés: esos
  // idiomas no tienen web completa.
  const homeLocale = siteLocale(useLocale());
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 border-b border-line-2 bg-[#F6F4EF]/95 backdrop-blur transition-[height]",
        compact ? "h-[54px] min-[1100px]:h-16" : "h-16 min-[1100px]:h-[74px]"
      )}
    >
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-4 min-[1100px]:px-10">
        <Link href="/" locale={homeLocale} aria-label={t("nav.home")}>
          <Image
            src="/logo.webp"
            alt="Pádel & Pickleball Albufera"
            width={140}
            height={34}
            sizes="140px"
            quality={70}
            className={cn("block w-auto transition-[height]", compact ? "h-[29px]" : "h-[34px]")}
          />
        </Link>

        {variant === "landing" ? (
          <>
            <div className="hidden items-center gap-3 min-[1100px]:flex">
              <PhoneLink
                placement="cabecera"
                className="inline-flex h-11 items-center gap-2 rounded-lg border-[1.5px] border-[#C9C5BA] px-3.5 text-sm font-semibold text-ink"
              >
                <Phone aria-hidden="true" className="size-[18px]" />
                <PhoneNumber />
              </PhoneLink>
              <WhatsAppLink
                placement="cabecera"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-wa px-[17px] text-sm font-bold text-wa-ink hover:brightness-95"
              >
                <WhatsappIcon className="size-[18px]" />
                {t("common.writeWhatsapp")}
              </WhatsAppLink>
            </div>
            <div className="flex items-center gap-2 min-[1100px]:hidden">
              <PhoneLink placement="cabecera" aria-label={t("common.call")} className={ICON_BOX}>
                <Phone aria-hidden="true" className="size-5" />
              </PhoneLink>
              <WhatsAppLink
                placement="cabecera"
                aria-label="WhatsApp"
                className="flex size-11 items-center justify-center rounded-lg bg-wa text-wa-ink"
              >
                <WhatsappIcon className="size-5" />
              </WhatsAppLink>
            </div>
          </>
        ) : (
          <>
            <nav
              aria-label={t("common.mainNav")}
              className="hidden items-center gap-4 min-[1100px]:flex"
            >
              {PRIMARY_NAV_ROUTES.map((link) => {
                const activo = link.href === pathname;
                return (
                  <Link
                    key={link.key}
                    href={link.href}
                    aria-current={activo ? "page" : undefined}
                    className={cn(
                      "shrink-0 border-b-2 py-2.5 text-sm font-semibold whitespace-nowrap hover:text-acc-ink",
                      activo ? "border-acc text-acc-ink" : "border-transparent text-ink"
                    )}
                  >
                    {t(`nav.${link.key}`)}
                  </Link>
                );
              })}
              <NavMoreMenu className="shrink-0" />
              <LanguageSwitcher className="ml-1.5 shrink-0" />
              <WhatsAppLink
                placement="cabecera"
                className="shrink-0 rounded-lg bg-acc px-[17px] py-[11px] text-sm font-bold whitespace-nowrap text-acc-fg hover:brightness-95"
              >
                {t("common.requestQuote")}
              </WhatsAppLink>
            </nav>

            <div className="flex items-center gap-2 min-[1100px]:hidden">
              <PhoneLink placement="cabecera" aria-label={t("common.call")} className={ICON_BOX}>
                <Phone aria-hidden="true" className="size-5" />
              </PhoneLink>
              <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
                <SheetTrigger asChild>
                  <button type="button" aria-label={t("common.menu")} className={ICON_BOX}>
                    <Menu aria-hidden="true" className="size-5" />
                  </button>
                </SheetTrigger>
                <SheetContent aria-describedby={undefined}>
                  <SheetTitle className="sr-only">{t("common.menu")}</SheetTitle>
                  <div className="mb-4 flex items-center justify-between">
                    <Image
                      src="/logo.webp"
                      alt="Pádel & Pickleball Albufera"
                      width={120}
                      height={30}
                      sizes="120px"
                      quality={70}
                      style={{ height: 30, width: "auto" }}
                    />
                    <SheetClose asChild>
                      <button type="button" aria-label={t("common.closeMenu")} className={ICON_BOX}>
                        <X aria-hidden="true" className="size-5" />
                      </button>
                    </SheetClose>
                  </div>
                  <nav aria-label={t("common.mobileNav")} className="flex flex-col">
                    {NAV_ROUTES.map((link) => {
                      const activo = link.href === pathname;
                      return (
                        <SheetClose asChild key={link.key}>
                          <Link
                            href={link.href}
                            aria-current={activo ? "page" : undefined}
                            className={cn(
                              "font-display border-b border-line-2 py-3 text-[19px] font-semibold uppercase tracking-[0.03em]",
                              activo ? "text-acc-ink" : "text-ink"
                            )}
                          >
                            {t(`nav.${link.key}`)}
                          </Link>
                        </SheetClose>
                      );
                    })}
                  </nav>
                  <div className="mt-4">
                    <LanguageSwitcher />
                  </div>
                  <div className="mt-4 flex flex-col gap-2.5">
                    <Button variant="whatsapp" asChild>
                      <WhatsAppLink placement="menu_movil">
                        <WhatsappIcon className="size-5" />
                        {t("common.whatsappDirect")}
                      </WhatsAppLink>
                    </Button>
                    <Button asChild>
                      <PhoneLink placement="menu_movil">
                        <Phone aria-hidden="true" className="size-5" />
                        {t("common.callNow")}
                      </PhoneLink>
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
