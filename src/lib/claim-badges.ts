import { getTranslations } from "next-intl/server";

import { CLAIMS } from "@/lib/claims";

/**
 * Sellos del hero que dependen de un dato sin confirmar (años, obras,
 * garantía). Devuelve solo los confirmados en lib/claims.ts; hoy, ninguno.
 */
export async function claimBadges(): Promise<string[]> {
  const t = await getTranslations("claimBadges");
  const out: string[] = [];
  if (CLAIMS.yearsExperience !== null) out.push(t("years", { n: CLAIMS.yearsExperience }));
  if (CLAIMS.projectsDelivered !== null) out.push(t("projects", { n: CLAIMS.projectsDelivered }));
  if (CLAIMS.warrantyYears !== null) out.push(t("warranty", { n: CLAIMS.warrantyYears }));
  return out;
}

/**
 * Sellos de garantía (proceso): decenal francesa y años de garantía. Solo los
 * confirmados en lib/claims.ts; hoy, ninguno.
 */
export async function guaranteeBadges(): Promise<string[]> {
  const t = await getTranslations("claimBadges");
  const out: string[] = [];
  if (CLAIMS.frenchDecennale) out.push(t("decennale"));
  if (CLAIMS.warrantyYears !== null) out.push(t("warranty", { n: CLAIMS.warrantyYears }));
  return out;
}
