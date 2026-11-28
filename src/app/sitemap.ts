import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { site } from "@/data/site";
import { publishedProjects } from "@/data/projects";

/** Every public page in all three languages, for Google. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const pages = ["/", "/services", "/services/website-design", "/services/digital-marketing", "/services/business-formation", "/work", "/pricing", "/about", "/contact", "/privacy", "/terms", "/disclaimer"] as const;
  const path = (key: string, locale: string, slug?: string) => {
    const p = (routing.pathnames as Record<string, string | Record<string, string>>)[key];
    const local = typeof p === "string" ? p : p?.[locale] ?? key;
    return `/${locale}${(slug ? local.replace("[slug]", slug) : local).replace(/^\/$/, "")}`;
  };
  const entry = (key: string, slug?: string) =>
    routing.locales.map((locale) => ({
      url: base + path(key, locale, slug),
      alternates: { languages: Object.fromEntries(routing.locales.map((l) => [l, base + path(key, l, slug)])) },
    }));
  return [...pages.flatMap((k) => entry(k)), ...publishedProjects.flatMap((p) => entry("/work/[slug]", p.slug))];
}
