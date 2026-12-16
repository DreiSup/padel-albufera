"use client";

import dynamic from "next/dynamic";
import { useLocale, useTranslations } from "next-intl";

import { Cookie } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { siteLocale } from "@/i18n/routing";
import { consentConfig } from "@/consent.config";
import { useConsent } from "./consent-provider";

// El panel granular solo se abre bajo demanda: se descarga al pedirlo, fuera
// del JS inicial de todas las rutas.
const PreferencesModal = dynamic(
  () => import("./preferences-modal").then((m) => m.PreferencesModal),
  { ssr: false },
);

export function CookieBanner() {
  const t = useTranslations("consent");
  const policyLocale = siteLocale(useLocale());
  const { consent, isLoaded, acceptAll, rejectAll, openPreferences, preferencesOpen } =
    useConsent();

  // Con CMP externa configurada, la interfaz de consentimiento es la suya:
  // dos banners a la vez serían un desastre legal y de usabilidad.
  const cmpExterna = Boolean(process.env.NEXT_PUBLIC_CMP_ID);

  // Nada hasta haber leído la cookie, para no parpadear en usuarios que ya
  // decidieron. Al ser position:fixed, el banner no desplaza contenido (0 CLS).
  const mostrarBanner = !cmpExterna && isLoaded && consent === null;

  return (
    <>
      {mostrarBanner && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label={t("titulo")}
          // Se apila POR ENCIMA de la barra fija de contacto (58 px) en móvil:
          // los botones de WhatsApp y teléfono tienen que seguir alcanzables.
          // En escritorio, tarjeta abajo a la izquierda (diseño v2).
          className="fixed inset-x-0 bottom-[calc(58px+env(safe-area-inset-bottom,0px))] z-50 px-3 pb-3 min-[1100px]:right-auto min-[1100px]:bottom-0 min-[1100px]:px-6 min-[1100px]:pb-6"
        >
          <div className="mx-auto flex max-w-[460px] flex-col gap-3 rounded-[10px] border border-line-2 bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.12)] min-[1100px]:mx-0">
            <div className="flex items-start gap-2.5">
              <Cookie aria-hidden="true" className="mt-px size-5 shrink-0 text-acc-ink" />
              <p className="m-0 text-[13.5px] leading-[1.5] text-[#2A2D30]">
                {t("texto")}{" "}
                <Link
                  href={consentConfig.cookiePolicyUrl}
                  locale={policyLocale}
                  className="text-acc-ink underline underline-offset-2"
                >
                  {t("verPolitica")}
                </Link>
              </p>
            </div>

            {/* Requisito legal, no decisión de diseño: "Rechazar" y "Aceptar"
                comparten estilo, tamaño y jerarquía. NO degradar el rechazo a
                variant="ghost" ni a un enlace: hacerlo convierte el
                consentimiento en no válido. */}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={rejectAll}
                className="h-11 flex-1 cursor-pointer rounded-lg border-[1.5px] border-dark bg-dark text-sm font-bold text-white hover:bg-[#2B2F33]"
              >
                {t("rechazar")}
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="h-11 flex-1 cursor-pointer rounded-lg border-[1.5px] border-dark bg-dark text-sm font-bold text-white hover:bg-[#2B2F33]"
              >
                {t("aceptar")}
              </button>
            </div>

            <button
              type="button"
              onClick={openPreferences}
              className="min-h-11 cursor-pointer self-center px-3 text-[12.5px] text-ink-2 underline underline-offset-2 hover:text-ink"
            >
              {t("configurar")}
            </button>
          </div>
        </div>
      )}

      {/* El panel también se abre desde el footer con el consentimiento ya dado. */}
      {isLoaded && preferencesOpen && <PreferencesModal />}
    </>
  );
}
