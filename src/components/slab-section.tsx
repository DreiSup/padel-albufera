import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { Section, SectionHeading } from "@/components/ui/section";
import { BLUR } from "@/lib/image-blur";
import { cardSizes } from "@/lib/image-sizes";
import { PHOTOS } from "@/lib/photos";

/**
 * «Todo se juega en la solera»: el argumento que separa a la empresa de un
 * montador de kits. Corte del suelo en CSS puro (sin imagen ni JS), foto real
 * de una solera recién vertida y tres cifras.
 */
export async function SlabSection() {
  const t = await getTranslations("slab");
  const points = t.raw("points") as { value: string; text: string }[];
  const foto = PHOTOS.obraLosa;
  return (
    <Section tone="dark">
      <SectionHeading tone="dark" eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />

      <div className="mt-6 flex flex-wrap items-start gap-4">
        <figure className="m-0 min-w-0 flex-[1.3_1_420px] rounded-[10px] border border-dark-line bg-dark-card p-5 max-[899px]:basis-full">
          <figcaption className="mb-3.5 text-[11px] font-bold uppercase tracking-[0.16em] text-on-dark-muted">
            {t("diagramTitle")}
          </figcaption>
          <div className="flex items-stretch gap-3.5">
            <div aria-hidden="true" className="flex min-w-0 flex-auto flex-col overflow-hidden rounded-md">
              <div className="h-[26px] bg-[repeating-linear-gradient(90deg,#1E6FD9_0_3px,#2A7BE6_3px_6px)]" />
              <div className="h-3 bg-[#D9C9A3] bg-[radial-gradient(#B9A77C_1px,transparent_1.2px)] bg-size-[5px_5px]" />
              <div className="relative h-[104px] bg-[#8E9196] bg-[radial-gradient(rgba(23,25,27,0.35)_1.2px,transparent_1.5px),radial-gradient(rgba(255,255,255,0.25)_1px,transparent_1.3px)] bg-size-[9px_9px,13px_13px] bg-position-[0_0,4px_6px] shadow-[inset_0_0_0_2px_#17C05F]">
                <div className="absolute inset-x-[6%] top-[62%] border-t-2 border-dashed border-dark" />
              </div>
              <div className="h-[54px] bg-[#6B6F73] bg-[repeating-linear-gradient(0deg,transparent_0_13px,rgba(0,0,0,0.25)_13px_14px)]" />
              <div className="h-10 bg-[#4A3E33] bg-[repeating-linear-gradient(135deg,transparent_0_8px,rgba(0,0,0,0.2)_8px_9px)]" />
            </div>
            <ul className="flex flex-[0_0_128px] flex-col text-[13px] leading-[1.25] text-on-dark min-[900px]:basis-[220px]">
              <li className="flex h-[38px] items-center">{t("layers.turf")}</li>
              <li className="flex h-[104px] flex-col justify-center gap-[3px]">
                <strong className="font-display text-[26px] leading-none text-acc">{t("layers.slabValue")}</strong>
                <span className="font-semibold text-white">{t("layers.slab")}</span>
              </li>
              <li className="flex h-[54px] items-center">{t("layers.base")}</li>
              <li className="flex h-10 items-center text-on-dark-muted">{t("layers.ground")}</li>
            </ul>
          </div>
          <p className="mt-3.5 text-[13px] text-on-dark-muted">{t("slope")}</p>
        </figure>

        <figure className="m-0 flex min-w-0 flex-[1_1_280px] flex-col overflow-hidden rounded-[10px] border border-dark-line bg-dark-card">
          <div className="relative h-[340px]">
            <Image
              src={foto.src}
              alt={foto.alt}
              fill
              sizes={cardSizes("480px")}
              quality={70}
              placeholder="blur"
              blurDataURL={BLUR[foto.src]}
              className="object-cover"
            />
          </div>
          <figcaption className="px-3.5 py-2.5 text-[13px] text-[#D8D6CF]">{t("photoCaption")}</figcaption>
        </figure>
      </div>

      <ul className="mt-7 grid grid-cols-1 gap-[22px] min-[900px]:grid-cols-3">
        {points.map((p) => (
          <li key={p.value} className="flex flex-col gap-1.5">
            <span className="font-display text-[40px] font-bold uppercase leading-[0.95] text-acc">{p.value}</span>
            <span className="text-sm leading-[1.5] text-on-dark">{p.text}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
