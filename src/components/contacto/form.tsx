"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { WhatsappIcon } from "@/components/icons";
import { waHref } from "@/lib/contact";
import { pushEvento } from "@/lib/analytics";
import { useAttribution } from "@/lib/attribution/use-attribution";
import { cn } from "@/lib/utils";

// «Prepara tu mensaje» en 3 preguntas.
//
// No hay backend: las respuestas componen un mensaje de WhatsApp que el
// visitante ve en vivo y revisa antes de enviar. Es el canal real de
// conversión del negocio. La medición es la misma de siempre: el envío emite
// `formulario_whatsapp` (con `tipo_proyecto`) y añade el código de referencia
// de la atribución al final del mensaje.

interface Opcion {
  label: string;
  /** Cómo se escribe la opción dentro de la frase del mensaje. */
  msg: string;
}

const inputCls =
  "h-12 w-full rounded-lg border-[1.5px] border-field bg-white px-3.5 text-[15px] font-medium text-ink placeholder:text-muted focus-visible:border-acc focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acc/40";
const labelCls = "mb-1.5 block text-[12.5px] font-bold uppercase tracking-[0.06em] text-ink-2";

function Chips({
  name,
  options,
  value,
  onChange,
}: {
  name: string;
  options: Opcion[];
  value: number | null;
  onChange: (i: number | null) => void;
}) {
  return (
    <div role="group" aria-labelledby={name} className="mt-3 flex flex-wrap gap-2">
      {options.map((o, i) => {
        const on = value === i;
        return (
          <button
            key={o.label}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(on ? null : i)}
            className={cn(
              "min-h-11 rounded-lg border-[1.5px] px-3.5 text-[14px] font-semibold transition-colors",
              on ? "border-acc bg-acc/13 text-acc-ink" : "border-field bg-white text-ink hover:border-acc"
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

function Bloque({ n, id, title, children, last = false }: { n: string; id: string; title: string; children: React.ReactNode; last?: boolean }) {
  return (
    <div className={cn("py-4", !last && "border-b border-line-soft")}>
      <p id={id} className="m-0 flex items-baseline gap-2.5">
        <span className="font-display text-[15px] font-bold text-acc-ink">{n}</span>
        <span className="text-[15px] font-bold">{title}</span>
      </p>
      {children}
    </div>
  );
}

export function ContactoForm() {
  const t = useTranslations("contact.prep");
  const tconv = useTranslations("conversion");
  const locale = useLocale();
  const attr = useAttribution();

  const proyectos = t.raw("projects") as Opcion[];
  const plazos = t.raw("when") as Opcion[];

  const [proyecto, setProyecto] = useState<number | null>(null);
  const [plazo, setPlazo] = useState<number | null>(null);
  const [municipio, setMunicipio] = useState("");
  const [terreno, setTerreno] = useState("");

  const elegido = proyecto === null ? null : proyectos[proyecto];
  const partes = [
    elegido ? t("intro", { project: elegido.msg }) : t("introGeneric"),
    municipio.trim() ? t("lineTown", { value: municipio.trim() }) : null,
    terreno.trim() ? t("lineLand", { value: terreno.trim() }) : null,
    plazo !== null ? t("lineWhen", { value: plazos[plazo].msg }) : null,
  ].filter(Boolean);
  const mensaje = partes.join(" ");

  const enviar = () => {
    const texto = attr?.ref ? `${mensaje}\n${tconv("refLinea", { ref: attr.ref })}` : mensaje;
    pushEvento({
      event: "formulario_whatsapp",
      ref_code: attr?.ref ?? "",
      placement: "contacto",
      page_path: window.location.pathname,
      locale,
      tipo_proyecto: elegido?.label ?? "",
    });
    window.location.assign(waHref(locale, texto));
  };

  return (
    <div>
      <Eyebrow>{t("eyebrow")}</Eyebrow>
      <h2 className="font-display mt-2 mb-3.5 text-[31px] font-bold uppercase leading-[0.95]">{t("title")}</h2>

      <div className="rounded-[12px] border border-line bg-white px-[18px] pt-1.5 pb-[18px]">
        <Bloque n="01" id="prep-q1" title={t("q1")}>
          <Chips name="prep-q1" options={proyectos} value={proyecto} onChange={setProyecto} />
        </Bloque>

        <Bloque n="02" id="prep-q2" title={t("q2")}>
          <div className="mt-3 grid gap-3 min-[900px]:grid-cols-2">
            <div>
              <label htmlFor="prep-town" className={labelCls}>{t("town")}</label>
              <input
                id="prep-town"
                className={inputCls}
                autoComplete="address-level2"
                value={municipio}
                onChange={(e) => setMunicipio(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="prep-land" className={labelCls}>{t("land")}</label>
              <input
                id="prep-land"
                className={inputCls}
                placeholder={t("landPh")}
                value={terreno}
                onChange={(e) => setTerreno(e.target.value)}
              />
            </div>
          </div>
        </Bloque>

        <Bloque n="03" id="prep-q3" title={t("q3")} last>
          <Chips name="prep-q3" options={plazos} value={plazo} onChange={setPlazo} />
        </Bloque>

        <div className="rounded-[10px] bg-[#E7F6EC] px-3.5 py-3" aria-live="polite">
          <p className="m-0 text-[11px] font-bold uppercase tracking-[0.08em] text-acc-ink">{t("preview")}</p>
          <p className="m-0 mt-1.5 text-[14.5px] leading-[1.5] text-ink">{mensaje}</p>
        </div>

        <Button variant="whatsapp" size="wrap" className="mt-3.5 w-full" onClick={enviar}>
          <WhatsappIcon className="size-5" />
          {t("send")}
        </Button>
        <p className="m-0 mt-2.5 text-[12.5px] leading-[1.5] text-muted">{t("note")}</p>
      </div>
    </div>
  );
}
