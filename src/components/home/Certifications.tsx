import { getTranslations } from "next-intl/server";
import { certifications } from "@/data/certifications";
import { SectionNumber } from "@/components/editorial/Parens";

/** Certifications — simple hairline list: certification on the left, issuer on the right. */
export async function Certifications({ number }: { number: number }) {
  const t = await getTranslations("certs");
  return (
    <section aria-labelledby="certs-title" className="mx-auto w-full max-w-[110rem] bg-paper px-7 py-12 ring-1 ring-stone [container-type:inline-size] sm:px-10 md:py-20 lg:px-14 xl:px-16">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="certs-title" className="[font-size:min(var(--text-h1),10cqi)] leading-[0.95]">{t("title")}</h2>
        <SectionNumber n={number} size="xl" />
      </div>
      <ul className="mt-8 border-t-2 md:mt-12 border-ink">
        {certifications.map((c) => (
          <li key={c.name} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-b border-ink/15 py-4 md:py-5">
            <span className="font-display text-[clamp(1.25rem,1rem+0.9vw,1.875rem)] font-extrabold uppercase leading-[1] tracking-[-0.035em]">{c.name}</span>
            <span className="font-bold text-berry"><span className="sr-only">{t("by")} </span>{c.issuer}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
