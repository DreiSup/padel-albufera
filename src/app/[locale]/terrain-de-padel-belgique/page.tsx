import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { LandingPage } from "@/components/landing-page";

// Landing de Google Ads para Bélgica (francófonos).
// Solo existe en /fr y no se indexa. Fuera del sitemap a propósito.
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: "fr" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "landings.befr.meta" });
  return {
    title: { absolute: t("title") },
    description: t("description"),
    robots: { index: false, follow: true },
    openGraph: { title: t("title"), description: t("description"), locale },
  };
}

export default async function LandingBeFrPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "fr") notFound();
  setRequestLocale(locale);
  return <LandingPage id="befr" placement="landing_be" />;
}
