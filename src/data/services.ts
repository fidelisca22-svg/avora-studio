/**
 * Service index (Services page + home "What we do").
 * Names and descriptions live in messages/*.json (home2.services.items).
 * Prices are read from pricing.ts — never typed here.
 */
import type { StaticPathname } from "@/i18n/routing";
import type { PackageCategory } from "./pricing";

export type ServicePrice =
  | { kind: "package"; id: string; from?: boolean }                  // package price ("From $X" when from)
  | { kind: "from"; category: PackageCategory; monthly?: boolean }   // lowest price in a category
  | { kind: "included" }                                             // included in website packages
  | { kind: "includedBusiness" }                                     // included from the Business Website up
  | { kind: "custom" };                                              // custom quote

export type ServiceHref = StaticPathname | { pathname: StaticPathname; query: Record<string, string> };
export type ServiceItem = { key: string; href: ServiceHref; price: ServicePrice };
export type ServiceCategory = { key: PackageCategory; href: ServiceHref; items: ServiceItem[] };

const tab = (t: PackageCategory): ServiceHref => ({ pathname: "/pricing", query: { tab: t } });

/** The five categories, in the order clients usually need them. */
export const serviceCategories: ServiceCategory[] = [
  {
    key: "business",
    href: "/services/business-formation",
    items: [
      { key: "llc", href: "/services/business-formation", price: { kind: "package", id: "llc-assistance" } },
      { key: "ein", href: "/services/business-formation", price: { kind: "package", id: "ein-assistance" } },
      { key: "itin", href: "/services/business-formation", price: { kind: "package", id: "itin-assistance" } },
      { key: "email", href: "/services/business-formation", price: { kind: "package", id: "business-email" } },
      { key: "launch", href: "/services/business-formation", price: { kind: "custom" } },
    ],
  },
  {
    key: "branding",
    href: tab("branding"),
    items: [
      { key: "logo", href: tab("branding"), price: { kind: "package", id: "logo-design" } },
      { key: "brandKit", href: tab("branding"), price: { kind: "package", id: "brand-identity-kit" } },
      { key: "businessCards", href: tab("branding"), price: { kind: "package", id: "business-cards" } },
      { key: "digitalCard", href: tab("branding"), price: { kind: "package", id: "digital-business-card" } },
      { key: "socialKit", href: tab("branding"), price: { kind: "package", id: "social-starter-kit" } },
    ],
  },
  {
    key: "website",
    href: "/services/website-design",
    items: [
      { key: "websites", href: "/services/website-design", price: { kind: "package", id: "starter-website", from: true } },
      { key: "landing", href: "/services/website-design", price: { kind: "package", id: "landing-page" } },
      { key: "refresh", href: "/services/website-design", price: { kind: "package", id: "website-refresh" } },
    ],
  },
  {
    key: "marketing",
    href: "/services/digital-marketing",
    items: [
      { key: "gbp", href: "/services/digital-marketing", price: { kind: "package", id: "gbp-setup" } },
      { key: "local", href: "/services/digital-marketing", price: { kind: "package", id: "local-visibility" } },
      { key: "social", href: "/services/digital-marketing", price: { kind: "package", id: "social-growth" } },
      { key: "ads", href: "/services/digital-marketing", price: { kind: "package", id: "google-ads-setup" } },
      { key: "consult", href: "/services/digital-marketing", price: { kind: "package", id: "marketing-consultation" } },
    ],
  },
  {
    key: "bundle",
    href: tab("bundle"),
    items: [{ key: "bundles", href: tab("bundle"), price: { kind: "from", category: "bundle" } }],
  },
];

/** Home hero split: the Business side and the Creative side. */
export const businessServices: ServiceItem[] = serviceCategories[0].items;
export const creativeServices: ServiceItem[] = [
  ...serviceCategories[1].items.filter((i) => ["logo", "brandKit", "businessCards"].includes(i.key)),
  ...serviceCategories[2].items.filter((i) => ["websites", "landing"].includes(i.key)),
  ...serviceCategories[3].items.filter((i) => ["gbp", "social", "ads"].includes(i.key)),
];
