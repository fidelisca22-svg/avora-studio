/**
 * PHOTO SLOTS — the only photo on the site is Camila's park portrait.
 * To change it: put the file in /public/photos/ and update `src`.
 * `position` is the focal point (CSS object-position) so she stays in frame.
 */
export type PhotoSlot = {
  src: string;
  alt: { en: string; pt: string; es: string };
  position?: string;
  brief: string;
};

export const photos = {
  founder: {
    src: "/photos/camila-park.webp",
    alt: { en: "Camila, founder of Avora, sitting on a park bench in autumn", pt: "Camila, fundadora da Avora, sentada em um banco de parque no outono", es: "Camila, fundadora de Avora, sentada en una banca del parque en otoño" },
    position: "58% 62%",
    brief: "Camila, park portrait",
  },
} satisfies Record<string, PhotoSlot>;

export type PhotoKey = keyof typeof photos;
