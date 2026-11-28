/**
 * Business details used across the site (header, footer, contact, JSON-LD).
 * TODO(Camila): fill the empty values; empty fields are hidden automatically.
 */
export const site = {
  name: "Avora Business & Creative Studio",
  shortName: "Avora",
  tagline: {
    en: "Your vision is where we begin.",
    pt: "Tudo começa com a sua visão.",
    es: "Todo comienza con tu visión.",
  },
  url: "https://avoracreative.netlify.app" as string, // switch to the custom domain once it is connected
  email: "fidelisca22@gmail.com" as string,
  phone: "(904) 239-7994" as string, // display format, e.g. "(904) 000-0000"
  whatsapp: "19042397994" as string, // international digits only, e.g. "19040000000"
  location: { city: "Jacksonville", region: "FL", country: "US" },
  serviceArea: {
    en: "Jacksonville, Florida, and clients online across the U.S.",
    pt: "Jacksonville, Flórida, e clientes online em todos os EUA.",
    es: "Jacksonville, Florida, y clientes en línea en todo EE. UU.",
  },
  socials: [] as { label: string; href: string }[],
  ga4MeasurementId: "" as string, // "G-XXXXXXX" — loaded only after cookie consent (Phase 5)
} as const;
