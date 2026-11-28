import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import {
  DEPOSIT_PERCENT, feesFor, formatPrice, getPackage, onboardingTopics, paymentType, purchasablePackages,
} from "@/data/pricing";
import { ParenShape, SectionNumber } from "@/components/editorial/Parens";
import { Deck, Slide, Half } from "@/components/slides/Slide";
import { GetStartedForm, type Summary } from "@/components/forms/GetStartedForm";

type Props = { params: Promise<{ locale: Locale; package: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => purchasablePackages().map((p) => ({ locale, package: p.id })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, package: id } = await params;
  const pkg = getPackage(id);
  return pkg ? { title: `${pkg.name[locale]} | Avora`, description: pkg.summary[locale], robots: { index: false } } : {};
}

const usd = (n: number, locale: Locale) =>
  new Intl.NumberFormat(locale === "pt" ? "pt-BR" : "en-US", { style: "currency", currency: "USD", currencyDisplay: locale === "pt" ? "symbol" : "narrowSymbol", maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);

/**
 * Get Started — (1) review the package, (2) onboarding form.
 * The order goes to Camila and she replies with next steps.
 */
export default async function GetStartedPage({ params }: Props) {
  const { locale, package: id } = await params;
  const pkg = getPackage(id);
  if (!pkg) notFound();
  if (paymentType(pkg) === "quote") redirect(`/${locale}/${{ en: "contact", pt: "contato", es: "contacto" }[locale]}?package=${pkg.id}`);
  setRequestLocale(locale);
  const t = await getTranslations("getStarted");
  const cat = await getTranslations("ui.pricing");

  const pay = paymentType(pkg) as Summary["payment"];
  const price = formatPrice(pkg, locale);
  const deposit = (pkg.price * DEPOSIT_PERCENT) / 100;
  const summary: Summary = {
    packageId: pkg.id,
    packageName: pkg.name[locale],
    payment: pay,
    price,
    dueNow: pay === "deposit" ? `${usd(deposit, locale)} (${DEPOSIT_PERCENT}%)` : price,
    dueLater: pay === "deposit" ? `${usd(pkg.price - deposit, locale)} (${100 - DEPOSIT_PERCENT}%)` : undefined,
    fees: feesFor(pkg).map((f) => ({ label: f.label[locale], note: f.note[locale] })),
    showLegal: onboardingTopics(pkg).llc || onboardingTopics(pkg).ein || onboardingTopics(pkg).itin,
  };

  const steps = [t("step1"), t("step2")];

  return (
    <Deck>
      {/* (1) Review */}
      <Slide label="pkg-title" split="7-5">
        <Half className="justify-between gap-10">
          <div className="[container-type:inline-size]">
            <Link href="/pricing" className="link tap text-small">← {t("back")}</Link>
            <ol className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-small font-extrabold" aria-label="Steps">
              {steps.map((s, i) => (
                <li key={s} className={i === 0 ? "text-ink" : "text-ink-soft"}>({i + 1}) {s}</li>
              ))}
            </ol>
            <p className="mt-8 text-small font-extrabold text-berry">{cat(pkg.category)}</p>
            <h1 id="pkg-title" className="mt-2 leading-[0.92] tracking-[-0.05em] [font-size:min(clamp(2.4rem,1rem+4vw,5.25rem),11cqi)]">{pkg.name[locale]}</h1>
            <p className="mt-6 max-w-[42ch] text-[1.1875rem] leading-relaxed">{pkg.summary[locale]}</p>
            {pkg.audience && <p className="mt-3 max-w-[48ch]"><span className="font-extrabold">{cat("bestFor")}:</span> {pkg.audience[locale]}</p>}
            <p className="mt-8 font-display text-[clamp(2.5rem,1.6rem+2.5vw,4rem)] font-extrabold normal-case leading-none tracking-[-0.045em]">{price}</p>
            {(pkg.pages || pkg.revisions !== undefined || pkg.timeline) && (
              <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3 border-t border-ink/15 pt-4">
                {pkg.pages && <div><dt className="text-small text-ink-soft">{t("pages")}</dt><dd className="font-extrabold">{pkg.pages}</dd></div>}
                {pkg.revisions !== undefined && <div><dt className="text-small text-ink-soft">{t("revisions")}</dt><dd className="font-extrabold">{pkg.revisions}</dd></div>}
                {pkg.timeline && <div><dt className="text-small text-ink-soft">{t("timeline")}</dt><dd className="font-extrabold">{pkg.timeline[locale]}</dd></div>}
              </dl>
            )}
          </div>
          <SectionNumber n={1} size="xl" />
        </Half>
        <Half className="justify-center bg-butter">
          <div className="relative mx-auto w-full max-w-md px-[14%] py-8">
            <ParenShape side="left" className="absolute left-0 top-0 h-full w-[11%]" />
            <ParenShape side="right" className="absolute right-0 top-0 h-full w-[11%]" />
            <h2 className="font-sans text-small font-extrabold uppercase tracking-[0.08em] text-berry">{t("included")}</h2>
            <ul className="mt-4 space-y-2.5 text-[1.125rem] font-bold leading-snug">
              {pkg.includes.map((i) => <li key={i.en}>{i[locale]}</li>)}
            </ul>
            {pkg.excludes.length > 0 && (
              <>
                <h2 className="mt-8 font-sans text-small font-extrabold uppercase tracking-[0.08em] text-berry">{t("notIncluded")}</h2>
                <ul className="mt-3 space-y-1.5 text-ink-soft">
                  {pkg.excludes.map((i) => <li key={i.en}>{i[locale]}</li>)}
                </ul>
              </>
            )}
            {pkg.upgrades && pkg.upgrades.length > 0 && (
              <>
                <h2 className="mt-8 font-sans text-small font-extrabold uppercase tracking-[0.08em] text-berry">{cat("upgrades")}</h2>
                <ul className="mt-3 space-y-1.5 text-ink-soft">
                  {pkg.upgrades.map((i) => <li key={i.en}>{i[locale]}</li>)}
                </ul>
              </>
            )}
            {pkg.note && <p className="mt-8 border-l-4 border-pink pl-3 text-small font-bold">{pkg.note[locale]}</p>}
          </div>
        </Half>
      </Slide>

      {/* (2) Details */}
      <section aria-labelledby="details-title" className="mx-auto grid w-full max-w-[110rem] gap-12 bg-paper px-7 py-14 ring-1 ring-stone sm:px-10 md:py-20 lg:grid-cols-[4fr_8fr] lg:px-14 xl:px-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionNumber n={2} size="xl" />
          <h2 id="details-title" className="mt-6 text-h2">{t("detailsTitle")}</h2>
          <p className="mt-4 max-w-[34ch] text-ink-soft">{t("detailsLead")}</p>
        </div>
        <GetStartedForm topics={onboardingTopics(pkg)} summary={summary} locale={locale} />
      </section>
    </Deck>
  );
}
