import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { getProject, publishedProjects } from "@/data/projects";
import { ButtonLink } from "@/components/ui/Button";
import { SectionNumber } from "@/components/editorial/Parens";
import { SpecRows } from "@/components/editorial/SpecRows";
import { ProcessSteps } from "@/components/editorial/ProcessSteps";
import { Deck, Slide, Half } from "@/components/slides/Slide";
import { BrowserFrame } from "@/components/home/BrowserFrame";
import { BrandBoard } from "@/components/work/BrandBoard";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => publishedProjects.map((p) => ({ locale, slug: p.slug })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = getProject(slug);
  return p ? { title: `${p.name} | Avora`, description: p.summary[locale] } : {};
}

// Project page — verified facts only (src/data/projects.ts). No invented results.
export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  const p = getProject(slug);
  if (!p || !p.published) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("servicePages");
  const ui = await getTranslations("ui");
  const others = publishedProjects.filter((o) => o.slug !== p.slug);

  return (
    <Deck>
      <Slide label="project-title" split="5-7">
        <Half className="justify-between gap-10">
          <div className="[container-type:inline-size]">
            <Link href="/work" className="link tap text-small">← {t("case.back")}</Link>
            <p className="mt-8 text-small font-extrabold text-berry">{p.industry[locale]}</p>
            <h1 id="project-title" className="mt-2 leading-[0.88] tracking-[-0.05em] [hyphens:none] [overflow-wrap:normal] [font-size:min(12cqi,4.75rem)]">{p.name}</h1>
            <p className="mt-6 max-w-[40ch] text-[1.1875rem] leading-relaxed">{p.summary[locale]}</p>
            {p.url && (
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block">
                <span className="inline-flex min-h-11 items-center gap-2 rounded-full bg-pink px-8 py-3.5 text-[1.1875rem] font-extrabold text-ink transition-colors hover:bg-berry hover:text-paper">
                  {t("case.visit")} <span aria-hidden="true">↗</span>
                </span>
              </a>
            )}
          </div>
          <SectionNumber n={1} size="xl" />
        </Half>
        <Half className="justify-center bg-butter">
          <BrowserFrame title={p.name} src={p.screenshot?.desktop} alt={`${p.name} website`} className="w-full" />
        </Half>
      </Slide>

      <BrandBoard project={p} locale={locale} number={2} />

      <section aria-labelledby="how-made-title" className="mx-auto w-full max-w-[110rem] bg-butter px-7 py-14 ring-1 ring-stone sm:px-10 md:py-20 lg:px-14 xl:px-16">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 id="how-made-title" className="text-h1">{t("case.howMade")}</h2>
          <SectionNumber n={3} size="xl" />
        </div>
        <ProcessSteps
          steps={p.process.map((s) => ({ title: s.title[locale], body: s.body[locale] }))}
          stepLabel={{ en: "Step", pt: "Etapa", es: "Paso" }[locale]}
        />
      </section>

      <section aria-labelledby="details-title" className="mx-auto w-full max-w-[110rem] bg-paper px-7 py-14 ring-1 ring-stone sm:px-10 md:py-20 lg:px-14 xl:px-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="details-title" className="text-h2">{t("case.services")}</h2>
          <SectionNumber n={4} size="xl" />
        </div>
        <SpecRows
          className="mt-10 max-w-4xl"
          rows={[
            { label: t("case.services"), value: <ul className="space-y-1">{p.services.map((s) => <li key={s.en}>{s[locale]}</li>)}</ul> },
            { label: t("case.platform"), value: p.platform },
            { label: t("case.industry"), value: p.industry[locale] },
          ]}
        />
      </section>

      {others.length > 0 && (
        <section aria-labelledby="more-title" className="mx-auto w-full max-w-[110rem] overflow-hidden bg-paper px-7 py-12 ring-1 ring-stone sm:px-10 md:py-20 lg:px-14 xl:px-16">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="more-title" className="text-h2">{t("case.more")}</h2>
            <SectionNumber n={5} size="xl" />
          </div>
          <p className="mt-6 text-small font-bold text-ink-soft md:hidden" aria-hidden="true">{ui("swipe")} →</p>
          <ul className="swipe mt-4 md:mt-10 md:grid-cols-3 md:gap-6 lg:gap-10">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={{ pathname: "/work/[slug]", params: { slug: o.slug } }} className="group block">
                  <BrowserFrame title={o.name} src={o.screenshot?.desktop} alt={`${o.name} website`} className="transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transform-none" />
                  <span className="mt-4 block font-display text-[1.5rem] font-extrabold uppercase leading-[0.95] tracking-[-0.04em]">{o.name}</span>
                  <span className="mt-1 block text-small font-bold text-berry">{o.industry[locale]}</span>
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink href="/contact" size="lg" className="mt-8 w-full sm:w-auto md:mt-12">{t("common.quote")}</ButtonLink>
        </section>
      )}
    </Deck>
  );
}
