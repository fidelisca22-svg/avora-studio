import { getTranslations } from "next-intl/server";
import { SectionNumber } from "@/components/editorial/Parens";
import { StarMark } from "@/components/brand/Logo";

/** (2) Philosophy — Camila's copy, word for word, paced as beats. */
export async function Philosophy({ number }: { number: number }) {
  const t = await getTranslations("home2.philosophy");
  const b2 = t.raw("b2") as string[];
  return (
    <section aria-labelledby="philosophy-title" className="mx-auto w-full max-w-[110rem] bg-paper ring-1 ring-stone">
      <div className="grid gap-10 px-7 py-16 sm:px-10 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:py-24 lg:px-14 xl:px-16">
        <div className="md:sticky md:top-28 md:self-start">
          <SectionNumber n={number} size="xl" />
          <p id="philosophy-title" className="mt-4 font-extrabold text-berry">{t("label")}</p>
        </div>
        <div className="max-w-[46rem] space-y-14 md:space-y-20">
          <p className="beat font-display text-[clamp(2.25rem,1.2rem+3.6vw,4.5rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.045em]">{t("b1")}</p>
          <p className="beat space-y-1 text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] font-extrabold leading-tight">
            {b2.map((l) => <span key={l} className="block">{l}</span>)}
          </p>
          <div className="space-y-6 text-[1.1875rem] leading-relaxed">
            <p className="beat max-w-[56ch]">{t("b3")}</p>
            <p className="beat max-w-[56ch]">{t("b4")}</p>
          </div>
          <p className="beat font-display text-[clamp(2rem,1.2rem+2.8vw,3.75rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.045em]">{t("b5")}</p>
          <p className="beat max-w-[56ch] text-[1.1875rem] leading-relaxed">{t("b6")}</p>
          <div className="beat space-y-3 border-l-4 border-pink pl-6 text-[1.3125rem] font-bold leading-snug">
            <p>{t("b7")}</p>
            <p>{t("b8")}</p>
          </div>
        </div>
      </div>
      <div className="border-t border-stone px-7 py-14 sm:px-10 md:py-20 lg:px-14 xl:px-16">
        <p className="beat flex items-start gap-4 font-display text-[clamp(2.75rem,1rem+6vw,7.5rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.05em]">
          <StarMark className="mt-[0.1em] size-[0.6em] shrink-0 text-pink" />
          <span>{t("tagline")}</span>
        </p>
      </div>
    </section>
  );
}
