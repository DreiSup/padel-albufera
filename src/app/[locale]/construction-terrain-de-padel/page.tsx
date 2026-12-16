import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { LandingPage } from "@/components/landing-page";

// Landing de Google Ads para Francia. Solo existe en /fr y no se indexa:
// /fr/terrain-de-padel sigue siendo la página de pádel (SEO). Fuera del
// sitemap a propósito.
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
  const t = await getTranslations({ locale, namespace: "landings.fr.meta" });
  return {
    title: { absolute: t("title") },
    description: t("description"),
    robots: { index: false, follow: true },
    openGraph: { title: t("title"), description: t("description"), locale },
  };
}

export default async function LandingFrPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "fr") notFound();
  setRequestLocale(locale);
  return <LandingPage id="fr" placement="landing_fr" />;
}
