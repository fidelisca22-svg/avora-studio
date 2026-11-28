import type { StaticPathname } from "@/i18n/routing";

export type NavLink = { key: string; href: StaticPathname };
/** Service menu links may open a Pricing tab (?tab=…). */
export type ServiceLink = { key: string; href: StaticPathname | { pathname: StaticPathname; query: Record<string, string> } };
export type NavGroup = { key: string; links: ServiceLink[] };

/**
 * Services menu: the five service categories. Labels live in messages/*.json under "nav".
 * Brand and Launch packages have no page of their own; they open that tab on Pricing.
 */
export const serviceGroups: NavGroup[] = [
  {
    key: "byCategory",
    links: [
      { key: "catBusiness", href: "/services/business-formation" },
      { key: "catBrand", href: { pathname: "/pricing", query: { tab: "branding" } } },
      { key: "catWebsite", href: "/services/website-design" },
      { key: "catGrow", href: "/services/digital-marketing" },
      { key: "catBundles", href: { pathname: "/pricing", query: { tab: "bundle" } } },
    ],
  },
];

export const primaryNav: NavLink[] = [
  { key: "work", href: "/work" },
  { key: "pricing", href: "/pricing" },
  { key: "story", href: "/about" },
];

export const footerCompany: NavLink[] = [
  { key: "story", href: "/about" },
  { key: "work", href: "/work" },
  { key: "pricing", href: "/pricing" },
  { key: "contact", href: "/contact" },
];

export const footerLegal: NavLink[] = [
  { key: "privacy", href: "/privacy" },
  { key: "terms", href: "/terms" },
  { key: "disclaimer", href: "/disclaimer" },
];
