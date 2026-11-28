import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { routing, type StaticPathname, type Locale } from "@/i18n/routing";
import { site } from "@/data/site";

/** Per-page metadata with canonical + hreflang alternates for EN/PT. */
export async function pageMetadata({
  locale,
  path,
  titleKey,
  noindex = false,
}: {
  locale: Locale;
  path: StaticPathname;
  titleKey?: string;
  noindex?: boolean;
}): Promise<Metadata> {
  const t = await getTranslations({ locale });
  const title = titleKey ? `${t(titleKey)} | Avora` : t("meta.title");
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, getPathname({ locale: l, href: path })]),
  );

  return {
    title,
    description: t("meta.description"),
    alternates: {
      canonical: getPathname({ locale, href: path }),
      languages: { ...languages, "x-default": languages[routing.defaultLocale] },
    },
    openGraph: { title, description: t("meta.description"), siteName: site.name, locale: { en: "en_US", pt: "pt_BR", es: "es_US" }[locale], type: "website" },
    robots: noindex ? { index: false, follow: false } : undefined,
  };
}
