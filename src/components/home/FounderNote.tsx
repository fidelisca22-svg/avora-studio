import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { photos } from "@/data/photos";
import { ParenShape, SectionNumber } from "@/components/editorial/Parens";
import { Slide, Half } from "@/components/slides/Slide";
import { ReadMore } from "@/components/editorial/ReadMore";

function Para({ text, bold }: { text: string; bold?: boolean }) {
  return <p className={bold ? "text-[1.1875rem] font-bold leading-snug md:text-[1.3125rem]" : undefined}>{text}</p>;
}

/**
 * Homepage founder section: Camila's story (left) and her personal quote
 * (right), placed right after the hero photo. Quote text is Camila’s exact words — do not edit.
 */
export async function FounderNote({ number, as: H = "h2", collapse = false }: { number: number; as?: "h1" | "h2"; /** Phones: hide the middle of the story behind "Keep reading" (home page). */ collapse?: boolean }) {
  const t = await getTranslations("founderNote");
  const paras = t.raw("paras") as string[];
  const locale = (await getLocale()) as Locale;
  const ui = await getTranslations("ui");

  return (
    <Slide label="founder-note-title" split="7-5" id="founder">
      <Half className="justify-between gap-8 md:gap-12">
        <div className="[container-type:inline-size]">
          <H id="founder-note-title" className="max-w-[14ch] leading-[0.98] [font-size:min(var(--text-h1),9.5cqi)]">{t("title")}</H>
          <div className="mt-8 max-w-[58ch] space-y-5 text-[1.125rem] leading-relaxed md:mt-10 md:text-[1.1875rem]">
            {paras.slice(0, 2).map((p, i) => <Para key={i} text={p} bold={i === 0} />)}
            {collapse ? (
              <ReadMore more={ui("readMore")} less={ui("readLess")}>
                {paras.slice(2).map((p, i) => <Para key={i} text={p} bold={i + 2 === paras.length - 1} />)}
              </ReadMore>
            ) : (
              paras.slice(2).map((p, i) => <Para key={i} text={p} bold={i + 2 === paras.length - 1} />)
            )}
          </div>
        </div>
        <SectionNumber n={number} size="xl" />
      </Half>

      <Half className="justify-center gap-6 bg-butter md:gap-10">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[18rem] sm:max-w-md overflow-hidden shadow-[0_30px_60px_-34px_rgb(23_23_23/0.5)]">
          <Image
            src={photos.founder.src}
            alt={photos.founder.alt[locale]}
            fill
            sizes="(min-width: 768px) 32vw, 90vw"
            className="object-cover"
            style={{ objectPosition: photos.founder.position }}
          />
        </div>
        <figure className="relative mx-auto w-full max-w-md px-[14%] py-8">
          <ParenShape side="left" className="absolute left-0 top-0 h-full w-[11%]" />
          <ParenShape side="right" className="absolute right-0 top-0 h-full w-[11%]" />
          <blockquote>
            <p className="text-[clamp(1.5rem,1.15rem+1.1vw,2.125rem)] font-extrabold leading-snug">
              “{t("quote")}”
            </p>
          </blockquote>
          <figcaption className="mt-6 text-small font-bold uppercase tracking-[0.06em] text-ink-soft">{t("attribution")}</figcaption>
        </figure>
      </Half>
    </Slide>
  );
}
