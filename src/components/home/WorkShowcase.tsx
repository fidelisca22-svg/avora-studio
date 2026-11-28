import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { publishedProjects } from "@/data/projects";
import { SectionNumber } from "@/components/editorial/Parens";
import { BrowserFrame } from "./BrowserFrame";

/** (4) Work — large alternating screenshots. Published projects only; verified facts only. */
export async function WorkShowcase({ number, as: H = "h2" }: { number: number; as?: "h1" | "h2" }) {
  const t = await getTranslations("home2.work");
  const locale = (await getLocale()) as Locale;
  return (
    <section aria-labelledby="work-title" className="mx-auto w-full max-w-[110rem] bg-butter px-7 py-16 ring-1 ring-stone sm:px-10 md:py-24 lg:px-14 xl:px-16">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <H id="work-title" className="text-h1">{t("title")}</H>
        <SectionNumber n={number} size="xl" />
      </div>
      <div className="mt-14 space-y-20">
        {publishedProjects.map((p, i) => (
          <article key={p.slug} className={`grid items-end gap-8 md:grid-cols-[8fr_4fr] ${i % 2 ? "md:[&>*:first-child]:order-2 md:grid-cols-[4fr_8fr]" : ""}`}>
            <BrowserFrame title={p.name} src={p.screenshot?.desktop} alt={`${p.name} website`} />
            <div>
              <p className="text-small font-extrabold text-berry">{p.industry[locale]}</p>
              <h3 className="mt-2 font-display text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.04em]">{p.name}</h3>
              <p className="mt-4 max-w-[42ch]">{p.summary[locale]}</p>
              <p className="mt-6 text-small font-extrabold">{t("services")}</p>
              <ul className="mt-2 space-y-1 text-small text-ink-soft">
                {p.services.map((s) => <li key={s.en}>{s[locale]}</li>)}
              </ul>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                <Link href={{ pathname: "/work/[slug]", params: { slug: p.slug } }} className="link">{t("case")}</Link>
                {p.url && <a href={p.url} className="link" target="_blank" rel="noopener noreferrer">{t("visit")}</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
