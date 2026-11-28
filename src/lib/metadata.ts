import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { routing, type StaticPathname, type Locale } from "@/i18n/routing";
import { site } from "@/data/site";

/** Per-page metadata with canonical + hreflang alternates for EN/PT/ES. */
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
  // Each page has its own description (messages → meta.descriptions); the site-wide one is the fallback.
  const descriptions = t.raw("meta.descriptions") as Record<string, string> | undefined;
  const description = descriptions?.[path] ?? t("meta.description");
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, getPathname({ locale: l, href: path })]),
  );

  return {
    title,
    description,
    alternates: {
      canonical: getPathname({ locale, href: path }),
      languages: { ...languages, "x-default": languages[routing.defaultLocale] },
    },
    openGraph: { title, description, siteName: site.name, locale: { en: "en_US", pt: "pt_BR", es: "es_US" }[locale], type: "website" },
    robots: noindex ? { index: false, follow: false } : undefined,
  };
}
