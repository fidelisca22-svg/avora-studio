import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { site } from "@/data/site";
import { publishedProjects } from "@/data/projects";
import { bundleValue, formatPrice, packagesBy } from "@/data/pricing";
import { businessServices, creativeServices } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";
import { ParenShape, SectionNumber } from "@/components/editorial/Parens";
import { Deck, Slide, Half } from "@/components/slides/Slide";
import { BrowserFrame } from "@/components/home/BrowserFrame";
import { FounderNote } from "@/components/home/FounderNote";
import { Certifications } from "@/components/home/Certifications";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/" });
}

/*
 * Home — short deck, five slides, little text. Long content lives on
 * Services, Work and Our Story.
 * (1) Tagline  (2) Founder story + photo  (3) What we do  (4) Launch packages  (5) Work  (6) Certifications  (7) Contact
 */
export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const loc = (await getLocale()) as Locale;

  return (
    <Deck>
      {/* (1) HERO — tagline on paper; what we do, wrapped in the logo's parentheses, on butter */}
      <Slide label="hero-title">
        <Half className="justify-between gap-6 md:gap-10">
          <div>
            <p className="mb-6 max-w-[44ch] text-small font-extrabold uppercase tracking-[0.14em] text-berry md:mb-8">{t("newHome.heroEyebrow")}</p>
            {/* Camila's own handwriting. The real text stays in the h1 for search engines and screen readers. */}
            <h1 id="hero-title" className="max-w-[36rem]">
              <span className="sr-only">{site.tagline[locale]}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/tagline-handwritten.svg" alt="" aria-hidden="true" width={3071} height={1095} className="block h-auto w-full -translate-x-[3%]" />
            </h1>
            {locale !== "en" && <p className="mt-3 text-[1.125rem] font-bold text-berry">{site.tagline[locale]}</p>}
            <p className="mt-6 max-w-[40ch] text-[1.125rem] leading-relaxed md:mt-8 md:text-[1.25rem]">{t("newHome.heroLead")}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/contact" size="lg" className="w-full sm:w-auto">{t("home2.hero.primary")}</ButtonLink>
              <a href="#founder" className={`${buttonClasses("secondary", "lg")} w-full sm:w-auto`}>{t("newHome.readStory")}</a>
            </div>
          </div>
          <SectionNumber n={1} size="xl" />
        </Half>
        <Half className="justify-center bg-butter">
          <div className="relative mx-auto w-full max-w-lg px-[15%] py-4 md:py-8 [container-type:inline-size]">
            <ParenShape side="left" className="absolute left-0 top-0 h-full w-[13%]" />
            <ParenShape side="right" className="absolute right-0 top-0 h-full w-[13%]" />
            <ul className="space-y-1 font-display [font-size:min(clamp(1.75rem,0.9rem+2.6vw,3.5rem),13cqi)] font-extrabold uppercase leading-[0.95] tracking-[-0.045em]">
              {/* Each line stays on one line ("LLC · EIN · ITIN" never breaks); the size shrinks to fit instead. */}
              {(t.raw("newHome.heroWords") as string[]).map((w) => <li key={w} className="whitespace-nowrap">{w}</li>)}
            </ul>
          </div>
        </Half>
      </Slide>

      <FounderNote number={2} collapse />

      {/* (3) WHAT WE DO — Business half / Creative half */}
      <Slide label="services-title">
        <h2 id="services-title" className="sr-only">{t("home2.services.title")}</h2>
        <Half className="justify-between gap-6 md:gap-10">
          <div>
            <p className="text-h2 font-display font-extrabold uppercase leading-[0.9] tracking-[-0.045em]">{t("newHome.business")}</p>
            <ul className="mt-6 space-y-2 text-[1.125rem] font-bold md:mt-8 md:text-[1.1875rem]">
              {businessServices.map((s) => <li key={s.key}>{t(`home2.services.items.${s.key}.name`)}</li>)}
            </ul>
            <Link href="/services/business-formation" className="link tap mt-4 md:mt-6">{t("newHome.exploreBusiness")}</Link>
          </div>
          <SectionNumber n={3} size="xl" />
        </Half>
        <Half className="justify-between gap-10 bg-butter">
          <div>
            <p className="text-h2 font-display font-extrabold uppercase leading-[0.9] tracking-[-0.045em]">{t("newHome.creative")}</p>
            <ul className="mt-6 space-y-2 text-[1.125rem] font-bold md:mt-8 md:text-[1.1875rem]">
              {creativeServices.map((s) => <li key={s.key}>{t(`home2.services.items.${s.key}.name`)}</li>)}
            </ul>
            <Link href="/services" className="link tap mt-4 md:mt-6">{t("newHome.exploreCreative")}</Link>
          </div>
        </Half>
      </Slide>

      {/* (4) LAUNCH PACKAGES — the three bundles, prices and contents straight from pricing.ts */}
      <section aria-labelledby="launch-title" className="mx-auto grid w-full max-w-[110rem] gap-10 bg-paper px-7 py-12 ring-1 ring-stone sm:px-10 md:grid-cols-[5fr_7fr] md:gap-14 md:py-20 lg:px-14 xl:px-16 [container-type:inline-size]">
        <div className="flex flex-col justify-between gap-8">
          <div>
            <h2 id="launch-title" className="max-w-[12ch] text-[length:min(var(--text-h1),12cqi)] leading-[0.95] md:text-[length:min(var(--text-h1),6.2cqi)]">{t("newHome.launch.title")}</h2>
            <p className="mt-6 max-w-[46ch] text-[1.125rem] leading-relaxed md:text-[1.1875rem]">{t("newHome.launch.body")}</p>
            <ButtonLink href={{ pathname: "/pricing", query: { tab: "bundle" } }} size="lg" className="mt-8 w-full sm:w-auto">{t("newHome.launch.cta")}</ButtonLink>
          </div>
          <SectionNumber n={4} size="xl" />
        </div>
        <div>
          <ul className="border-t-2 border-ink">
            {packagesBy("bundle").map((b) => {
              const worth = bundleValue(b);
              return (
                <li key={b.id} className="grid gap-3 border-b border-ink/15 py-6 sm:grid-cols-[1fr_auto] sm:gap-8">
                  <div>
                    <h3 className="font-display text-[clamp(1.375rem,1.1rem+0.9vw,2rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.04em]">{b.name[loc]}</h3>
                    <p className="mt-2 text-ink-soft">{b.summary[loc]}</p>
                    <p className="mt-3 text-small"><span className="font-extrabold">{t("newHome.launch.includes")}:</span> {b.includes.map((i) => i[loc]).join(" · ")}</p>
                  </div>
                  <div className="sm:text-right">
                    {b.priceSuffix === "+" && <p className="text-small font-extrabold uppercase tracking-[0.08em] text-berry">{t("ui.pricing.startingAt")}</p>}
                    <p className="whitespace-nowrap font-display text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)] font-extrabold leading-none tracking-[-0.045em]">{formatPrice({ price: b.price }, loc)}</p>
                    {worth && <p className="mt-2 text-small font-extrabold text-berry">{t("ui.pricing.save", { amount: formatPrice({ price: worth - b.price }, loc) })}</p>}
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-small text-ink-soft">{t("newHome.launch.note")}</p>
        </div>
      </section>

      {/* (5) WORK — all published projects, each opening the live site */}
      <section aria-labelledby="work-title" className="mx-auto w-full max-w-[110rem] overflow-hidden bg-butter px-7 py-12 ring-1 ring-stone sm:px-10 md:py-20 lg:px-14 xl:px-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="work-title" className="text-h1">{t("newHome.workTitle")}</h2>
          <SectionNumber n={5} size="xl" />
        </div>
        <p className="mt-6 text-small font-bold text-ink-soft md:hidden" aria-hidden="true">{t("ui.swipe")} →</p>
        <ul className="swipe mt-4 md:mt-12 md:grid-cols-2 md:gap-6 xl:grid-cols-4 xl:gap-8">
          {publishedProjects.map((p) => (
            <li key={p.slug} className="flex flex-col">
              <Link href={{ pathname: "/work/[slug]", params: { slug: p.slug } }} className="group block focus-visible:outline-offset-4" aria-label={`${p.name} — ${t("newHome.seeHow")}`}>
                <BrowserFrame title={p.name} src={p.screenshot?.desktop} alt={`${p.name} website`} className="transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transform-none" />
              </Link>
              <p className="mt-5 text-small font-extrabold text-berry">{p.industry[loc]}</p>
              <h3 className="mt-1 font-display text-[clamp(1.375rem,1.1rem+0.8vw,1.875rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.04em]">{p.name}</h3>
              <p className="mt-3 max-w-[40ch] text-ink-soft">{p.summary[loc]}</p>
              <div className="mt-2 flex flex-wrap gap-x-6">
                <Link href={{ pathname: "/work/[slug]", params: { slug: p.slug } }} className="link tap">{t("newHome.seeHow")}</Link>
                {p.url && (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="link tap">
                    {t("newHome.visit")} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Certifications number={6} />

      {/* (7) CTA */}
      <Slide tone="paper" label="cta-title" compact>
        <Half className="justify-between gap-8 md:col-span-2 md:min-h-[22rem] md:gap-12 [container-type:inline-size]">
          <h2 id="cta-title" className="text-display [font-size:min(var(--text-display),12.5cqi)]">{t("newHome.ctaTitle")}</h2>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <SectionNumber n={7} size="xl" />
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
              <ButtonLink href="/contact" size="lg" className="w-full sm:w-auto">{t("home2.cta.primary")}</ButtonLink>
              <ButtonLink href="/services" size="lg" variant="secondary" className="w-full sm:w-auto">{t("home2.cta.secondary")}</ButtonLink>
            </div>
          </div>
        </Half>
      </Slide>
    </Deck>
  );
}
