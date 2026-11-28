import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "pt", "es"],
  defaultLocale: "en",
  localePrefix: "always",
  // Internal path (left) → public URL per locale. PT slugs are translated for SEO.
  pathnames: {
    "/": "/",
    "/about": {en: "/our-story", pt: "/nossa-historia", es: "/nuestra-historia" }, // "Our Story" page
    "/services": {en: "/services", pt: "/servicos", es: "/servicios" },
    "/services/website-design": {
      en: "/services/website-design",
      pt: "/servicos/criacao-de-sites",
      es: "/servicios/diseno-web",
    },
    "/services/digital-marketing": {
      en: "/services/digital-marketing",
      pt: "/servicos/marketing-digital",
      es: "/servicios/marketing-digital",
    },
    "/services/business-formation": {
      en: "/services/business-formation",
      pt: "/servicos/abertura-de-empresa",
      es: "/servicios/apertura-de-empresa",
    },
    "/work": {en: "/work", pt: "/portfolio", es: "/portafolio" },
    "/work/[slug]": {en: "/work/[slug]", pt: "/portfolio/[slug]", es: "/portafolio/[slug]" },
    "/pricing": {en: "/pricing", pt: "/precos", es: "/precios" },
    "/contact": {en: "/contact", pt: "/contato", es: "/contacto" },
    "/get-started/[package]": {en: "/get-started/[package]", pt: "/comecar/[package]", es: "/empezar/[package]" },
    "/privacy": {en: "/privacy", pt: "/privacidade", es: "/privacidad" },
    "/terms": {en: "/terms", pt: "/termos", es: "/terminos" },
    "/disclaimer": {en: "/disclaimer", pt: "/aviso-legal", es: "/aviso-legal" },
    "/design-system": "/design-system",
    "/design-system/components": "/design-system/components",
  },
});

export type Locale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;
/** Paths without dynamic segments — safe for plain nav links. */
export type StaticPathname = Exclude<AppPathname, `${string}[${string}]${string}`>;
