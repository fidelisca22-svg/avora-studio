import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { photos } from "@/data/photos";
import { SectionNumber } from "@/components/editorial/Parens";
import { StarMark } from "@/components/brand/Logo";

type Block =
  | { t: "lead" | "p" | "strong" | "tagline"; text: string }
  | { t: "questions" | "pull"; lines: string[] };

/**
 * (5) Founder — "Behind every vision, there's a story."
 * Camila's story, word for word, paced as beats. Photo stays pinned on desktop.
 */
export async function Founder({ number, as: H = "h2" }: { number: number; as?: "h1" | "h2" }) {
  const t = await getTranslations("home2.founder");
  const locale = (await getLocale()) as Locale;
  const photo = photos.founder;
  const blocks = t.raw("blocks") as Block[];

  return (
    <section id="founder" aria-labelledby="founder-title" className="mx-auto grid w-full max-w-[110rem] scroll-mt-24 bg-paper text-ink ring-1 ring-stone md:grid-cols-[5fr_7fr]">
      <div className="relative min-w-0">
        <div className="relative aspect-[4/5] md:sticky md:top-20 md:aspect-auto md:h-[calc(100dvh-5rem)] md:max-h-[60rem]">
          <Image
            src={photo.src}
            alt={photo.alt[locale]}
            fill
            sizes="(min-width: 768px) 42vw, 100vw"
            className="object-cover"
            style={{ objectPosition: photo.position }}
          />
        </div>
      </div>

      <div className="min-w-0 p-7 sm:p-10 lg:p-14 xl:p-16">
        <SectionNumber n={number} size="xl" />
        <H id="founder-title" className="mt-8 max-w-[13ch] text-h1">{t("title")}</H>

        <div className="mt-12 max-w-[56ch] space-y-7 text-[1.1875rem] leading-relaxed">
          {blocks.map((b, i) => {
            switch (b.t) {
              case "lead":
                return <p key={i} className="beat text-[clamp(1.5rem,1.2rem+1vw,2rem)] font-extrabold leading-snug ">{b.text}</p>;
              case "strong":
                return <p key={i} className="beat pt-4 font-display text-[clamp(1.75rem,1.3rem+1.6vw,2.75rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.04em] ">{b.text}</p>;
              case "questions":
                return (
                  <ul key={i} className="beat space-y-2 border-l-4 border-pink py-1 pl-6 text-[clamp(1.25rem,1.1rem+0.6vw,1.5rem)] font-extrabold leading-snug ">
                    {b.lines.map((l) => <li key={l}>{l}</li>)}
                  </ul>
                );
              case "pull":
                return (
                  <div key={i} className="beat space-y-4 border-t border-ink/15 pt-8 text-[clamp(1.25rem,1.1rem+0.6vw,1.5rem)] font-bold leading-snug ">
                    {b.lines.map((l) => <p key={l}>{l}</p>)}
                  </div>
                );
              case "tagline":
                return (
                  <p key={i} className="beat flex items-start gap-3 pt-6 font-display text-[clamp(2rem,1.2rem+2.6vw,3.5rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.045em] ">
                    <StarMark className="mt-[0.1em] size-[0.6em] shrink-0 text-pink" />
                    <span>{b.text}</span>
                  </p>
                );
              default:
                return <p key={i} className="beat">{b.text}</p>;
            }
          })}
        </div>

        <p className="mt-14 border-t border-ink/15 pt-6">
          <span className="block font-display text-h3 font-extrabold uppercase tracking-[-0.03em]">{t("name")}</span>
          <span className="text-ink-soft">{t("role")}</span>
        </p>
      </div>
    </section>
  );
}
