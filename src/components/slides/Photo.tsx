import Image from "next/image";
import { photos, type PhotoKey } from "@/data/photos";

export const hasPhoto = (slot: PhotoKey) => Boolean(photos[slot].src);
import type { Locale } from "@/i18n/routing";

/** Fills its parent (which must be positioned). Placeholder until the photo is added. */
export function Photo({ slot, locale, priority = false, sizes = "50vw", tone = "stone" }: {
  slot: PhotoKey;
  locale: Locale;
  priority?: boolean;
  sizes?: string;
  tone?: "stone" | "pink" | "ink" | "butter";
}) {
  const p = photos[slot];
  if (p.src) {
    return (
      <Image
        src={p.src}
        alt={p.alt[locale]}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: "position" in p ? p.position : undefined }}
      />
    );
  }
  const bg = { stone: "bg-stone text-ink", pink: "bg-pink text-ink", ink: "bg-ink-soft text-paper", butter: "bg-butter text-ink" }[tone];
  return (
    <div className={`absolute inset-0 grid place-items-center p-6 ${bg}`} data-placeholder="photo" aria-hidden="true">
      <span className="max-w-[24ch] text-center text-small font-bold opacity-70">{p.brief}</span>
    </div>
  );
}
