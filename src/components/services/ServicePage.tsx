import { getLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { fees, type PackageCategory } from "@/data/pricing";
import { publishedProjects } from "@/data/projects";
import { ButtonLink } from "@/components/ui/Button";
import { ParenShape, SectionNumber } from "@/components/editorial/Parens";
import { ProcessSteps, type Step } from "@/components/editorial/ProcessSteps";
import { FAQ } from "@/components/editorial/FAQ";
import { Notice } from "@/components/editorial/Notice";
import { Deck, Slide, Half } from "@/components/slides/Slide";
import { PackageGrid } from "@/components/pricing/PackageGrid";
import { FeesPanel } from "@/components/pricing/FeesPanel";
import { BrowserFrame } from "@/components/home/BrowserFrame";
import { Link } from "@/i18n/navigation";

type Kind = "websites" | "marketing" | "formation";
const CATEGORY: Record<Kind, PackageCategory> = { websites: "website", marketing: "marketing", formation: "business" };

/**
 * Shared layout for the three service pages:
 * (1) intro + what you get  (2) packages  (3) how it works  (4) questions  (5) contact
 * Website pages add recent work; formation adds the disclaimer and official links.
 */
export async function ServicePage({ kind }: { kind: Kind }) {
  const t = await getTranslations(`servicePages.${kind}`);
  const c = await getTranslations("servicePages.common");
  const legal = await getTranslations("pricingPage");
  const ui = await getTranslations("ui");
  const locale = (await getLocale()) as Locale;
  const included = t.raw("included") as string[];
  const steps = t.raw("steps") as Step[];
  const faq = t.raw("faq") as { q: string; a: string }[];
  let n = 0;
  const next = () => ++n;

  return (
    <Deck>
      <Slide label="service-title">
        <Half className="justify-between gap-10">
          <div>
            <h1 id="service-title" className="max-w-[12ch] text-[clamp(2.6rem,0.8rem+5vw,6rem)] leading-[0.86] tracking-[-0.05em] [hyphens:manual]">{t("title")}</h1>
            <p className="mt-8 max-w-[42ch] text-[1.25rem] leading-relaxed">{t("intro")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact" size="lg">{c("quote")}</ButtonLink>
              <ButtonLink href="/pricing" size="lg" variant="secondary">{c("prices")}</ButtonLink>
            </div>
          </div>
          <SectionNumber n={next()} size="xl" />
        </Half>
        <Half className="justify-center bg-butter">
          <div className="relative mx-auto w-full max-w-md px-[14%] py-8">
            <ParenShape side="left" className="absolute left-0 top-0 h-full w-[11%]" />
            <ParenShape side="right" className="absolute right-0 top-0 h-full w-[11%]" />
            <h2 className="font-sans text-small font-extrabold uppercase tracking-[0.08em] text-berry">{c("included")}</h2>
            <ul className="mt-5 space-y-3 text-[1.1875rem] font-bold leading-snug">
              {included.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
        </Half>
      </Slide>

      {kind === "formation" && (
        <div className="mx-auto w-full max-w-[110rem]">
          <Notice title={legal("legalTitle")} tone="legal"><p>{legal("legal")}</p></Notice>
        </div>
      )}

      {kind === "websites" && (
        <section aria-labelledby="multi-title" className="mx-auto grid w-full max-w-[110rem] gap-8 bg-pink px-7 py-12 sm:px-10 md:grid-cols-[6fr_5fr] md:gap-14 md:py-16 lg:px-14 xl:px-16 [container-type:inline-size]">
          <h2 id="multi-title" className="max-w-[16ch] text-[length:min(var(--text-h1),11cqi)] leading-[0.92] md:text-[length:min(var(--text-h1),6cqi)]">{t("multiTitle")}</h2>
          <div className="space-y-4 self-end">
            <p className="text-[1.125rem] leading-relaxed md:text-[1.1875rem]">{t("multiBody")}</p>
            <p className="text-small font-bold">{t("multiNote")}</p>
            <p className="flex flex-wrap gap-2 pt-2" aria-hidden="true">
              {["English", "Español", "Português", "+"].map((l) => (
                <span key={l} className="rounded-full border-2 border-ink px-4 py-1 text-small font-extrabold">{l}</span>
              ))}
            </p>
          </div>
        </section>
      )}

      <section aria-labelledby="packages-title" className="mx-auto w-full max-w-[110rem] bg-paper px-7 py-14 ring-1 ring-stone sm:px-10 md:py-20 lg:px-14 xl:px-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="packages-title" className="text-h1">{c("packagesTitle")}</h2>
          <SectionNumber n={next()} size="xl" />
        </div>
        <div className="mt-8 md:mt-12"><PackageGrid category={CATEGORY[kind]} /></div>
        <div className="mt-12"><FeesPanel category={CATEGORY[kind]} /></div>
      </section>

      <section aria-labelledby="how-title" className="mx-auto w-full max-w-[110rem] bg-butter px-7 py-14 ring-1 ring-stone sm:px-10 md:py-20 lg:px-14 xl:px-16">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 id="how-title" className="text-h1">{c("howTitle")}</h2>
          <SectionNumber n={next()} size="xl" />
        </div>
        <ProcessSteps steps={steps} stepLabel={{ en: "Step", pt: "Etapa", es: "Paso" }[locale]} />
      </section>

      {kind === "websites" && publishedProjects.length > 0 && (
        <section aria-labelledby="recent-title" className="mx-auto w-full max-w-[110rem] overflow-hidden bg-paper px-7 py-12 ring-1 ring-stone sm:px-10 md:py-20 lg:px-14 xl:px-16">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="recent-title" className="text-h1">{c("workTitle")}</h2>
            <SectionNumber n={next()} size="xl" />
          </div>
          <p className="mt-6 text-small font-bold text-ink-soft md:hidden" aria-hidden="true">{ui("swipe")} →</p>
          <ul className="swipe mt-4 md:mt-12 md:grid-cols-2 md:gap-6 xl:grid-cols-4 xl:gap-8">
            {publishedProjects.map((p) => (
              <li key={p.slug}>
                <Link href={{ pathname: "/work/[slug]", params: { slug: p.slug } }} className="group block">
                  <BrowserFrame title={p.name} src={p.screenshot?.desktop} alt={`${p.name} website`} className="transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transform-none" />
                  <span className="mt-4 block font-display text-[1.375rem] font-extrabold uppercase leading-[0.95] tracking-[-0.04em]">{p.name}</span>
                  <span className="mt-1 block text-small font-bold text-berry">{p.industry[locale]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="faq-title" className={`mx-auto grid w-full max-w-[110rem] gap-12 px-7 py-14 ring-1 ring-stone sm:px-10 md:grid-cols-[5fr_7fr] md:py-20 lg:px-14 xl:px-16 ${kind === "websites" ? "bg-butter" : "bg-paper"}`}>
        <div>
          <SectionNumber n={next()} size="xl" />
          <h2 id="faq-title" className="mt-6 text-h2">{c("faqTitle")}</h2>
        </div>
        <div className="space-y-10">
          <FAQ items={faq} />
          {kind === "formation" && (
            <div>
              <h3 className="text-h3">{c("resourcesTitle")}</h3>
              <p className="mt-1 text-small text-ink-soft">{c("resourcesNote")}</p>
              <ul className="mt-4 space-y-2">
                {fees.filter((f) => f.kind === "government" && f.sourceUrl).map((f) => (
                  <li key={f.id}><a href={f.sourceUrl} target="_blank" rel="noopener noreferrer" className="link tap">{f.label[locale]}</a></li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <Slide tone="paper" label="service-cta" compact>
        <Half className="justify-between gap-12 md:col-span-2 md:min-h-[20rem] [container-type:inline-size]">
          <h2 id="service-cta" className="text-display [font-size:min(var(--text-display),12.5cqi)]">{c("ctaTitle")}</h2>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <SectionNumber n={next()} size="xl" />
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact" size="lg">{c("quote")}</ButtonLink>
              <ButtonLink href="/pricing" size="lg" variant="secondary">{c("prices")}</ButtonLink>
            </div>
          </div>
        </Half>
      </Slide>
    </Deck>
  );
}
