import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-700.css";
import "@fontsource/newsreader/latin-300.css";
import "@fontsource/figtree/latin-600.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/barlow/latin-400.css";
import "@fontsource/archivo/latin-700.css";
import "@fontsource/ibm-plex-sans/latin-400.css";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import type { Project } from "@/data/projects";
import { SectionNumber } from "@/components/editorial/Parens";

/** Text color with enough contrast on a swatch. */
function onColor(hex: string) {
  const n = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.35 ? "#171717" : "#F9F8F2";
}

/**
 * Project brand board (like a brand guide, without merchandise):
 * what the client wanted · the style · color palette · typography.
 * Palette and fonts are only shown when they were read from the real site.
 */
export async function BrandBoard({ project, locale, number }: { project: Project; locale: Locale; number: number }) {
  const b = project.brand;
  if (!b) return null;
  const t = await getTranslations("servicePages.case");

  return (
    <section aria-labelledby="brand-title" className="mx-auto w-full max-w-[110rem] bg-paper ring-1 ring-stone">
      <div className="flex flex-wrap items-end justify-between gap-6 px-7 pt-14 sm:px-10 md:pt-20 lg:px-14 xl:px-16">
        <h2 id="brand-title" className="text-h1">{t("brandTitle")}</h2>
        <SectionNumber n={number} size="xl" />
      </div>

      {/* Brief + style, side by side */}
      <div className="mt-10 grid md:grid-cols-2">
        <div className="bg-butter p-7 sm:p-10 lg:p-14">
          <h3 className="font-sans text-small font-extrabold uppercase tracking-[0.08em] text-berry">{t("brief")}</h3>
          <p className="mt-4 max-w-[48ch] text-[1.125rem] font-bold leading-snug md:text-[1.25rem]">{b.brief[locale]}</p>
        </div>
        <div className="border-t border-stone p-7 sm:p-10 md:border-l md:border-t-0 lg:p-14">
          <h3 className="font-sans text-small font-extrabold uppercase tracking-[0.08em] text-berry">{t("style")}</h3>
          <p className="mt-4 max-w-[48ch] text-[1.0625rem] leading-relaxed md:text-[1.1875rem]">{b.style[locale]}</p>
        </div>
      </div>

      {b.palette && (
        <div className="border-t border-stone px-7 py-10 sm:px-10 md:py-12 lg:px-14 xl:px-16">
          <h3 className="font-sans text-small font-extrabold uppercase tracking-[0.08em] text-berry">{t("palette")}</h3>
          <ul className="mt-8 grid grid-cols-3 gap-x-4 gap-y-6 sm:grid-cols-4 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))]">
            {b.palette.map((c) => (
              <li key={c.hex} className="text-center">
                <span
                  className="mx-auto block aspect-square w-full max-w-28 rounded-full ring-1 ring-ink/15"
                  style={{ backgroundColor: c.hex }}
                  aria-hidden="true"
                />
                <span className="mt-2 block text-small font-bold sm:mt-3 sm:text-base">{c.name[locale]}</span>
                <span className="block text-small uppercase tabular-nums text-ink-soft">{c.hex}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {b.fonts && (
        <div className={`grid border-t border-stone bg-butter ${b.fonts.length === 3 ? "lg:grid-cols-3" : "sm:grid-cols-2"}`}>
          {b.fonts.map((f, i) => (
            <div key={f.name} className={`flex items-center gap-6 p-7 sm:p-10 lg:p-12 ${i ? (b.fonts!.length === 3 ? "border-t border-stone lg:border-l lg:border-t-0" : "border-t border-stone sm:border-l sm:border-t-0") : ""}`}>
              <span aria-hidden="true" className="shrink-0 text-[clamp(4rem,2.5rem+5vw,7.5rem)] leading-none" style={{ fontFamily: f.css, fontWeight: f.weight ?? 400 }}>Aa</span>
              <div className="min-w-0">
                <h3 className="font-sans text-h3 normal-case" style={{ fontFamily: f.css, fontWeight: f.weight ?? 400, letterSpacing: 0 }}>{f.name}</h3>
                <p className="text-small font-extrabold text-berry">{f.role[locale]}</p>
                <p className="mt-2 break-all text-small text-ink-soft" style={{ fontFamily: f.css }}>ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789</p>
              </div>
            </div>
          ))}
        </div>
      )}
      {!b.palette && <p className="border-t border-stone px-7 py-8 text-small text-ink-soft sm:px-10 lg:px-14 xl:px-16">{t("paletteSoon")}</p>}
    </section>
  );
}
