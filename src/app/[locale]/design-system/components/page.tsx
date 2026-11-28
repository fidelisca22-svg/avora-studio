import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { projects } from "@/data/projects";
import { Section, SectionHeading } from "@/components/editorial/Section";
import { Parens, SectionNumber } from "@/components/editorial/Parens";
import { SpecRows } from "@/components/editorial/SpecRows";
import { SplitPanel, InsetFrame, TexturePlaceholder } from "@/components/editorial/SplitPanel";
import { ProcessSteps, type Step } from "@/components/editorial/ProcessSteps";
import { FAQ } from "@/components/editorial/FAQ";
import { CTABanner } from "@/components/editorial/CTABanner";
import { Notice, Badge } from "@/components/editorial/Notice";
import { Button, ButtonLink } from "@/components/ui/Button";
import { PricingExplorer } from "@/components/pricing/PricingExplorer";
import { ProjectCard } from "@/components/work/ProjectCard";
import { TextInput, TextArea, Select, Checkbox } from "@/components/forms/Field";
import { ServicePicker } from "@/components/forms/ServicePicker";
import { StarMark } from "@/components/brand/Logo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return { ...(await pageMetadata({ locale, path: "/design-system/components", noindex: true })), title: "Components | Avora (internal)" };
}

function Label({ children }: { children: string }) {
  return <p className="mb-6 border-b border-stone/60 pb-2 text-small font-extrabold text-ink-soft">{children}</p>;
}

// Internal Phase 2 review page (noindex). Sample copy is illustrative only.
export default async function Components({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("ui");
  const steps = t.raw("process.steps") as Step[];

  return (
    <>
      <Section>
        <SectionHeading as="h1" size="h1" title="Component library" lead="Phase 2 review. Every block below is a reusable component, already wired to the EN/PT toggle and the central pricing file." />
      </Section>

      {/* Parentheses system */}
      <Section tone="butter" labelledBy="c-parens">
        <Label>Parens · SectionNumber</Label>
        <h2 id="c-parens" className="sr-only">Parentheses</h2>
        <div className="flex flex-wrap items-end gap-10">
          <SectionNumber n={3} size="xl" />
          <SectionNumber n={4} size="lg" />
          <SectionNumber n={2} size="md" />
          <SectionNumber n={1} size="sm" />
          <span className="font-display text-h2 font-extrabold uppercase tracking-[-0.045em]"><Parens>Websites</Parens></span>
        </div>
        <p className="mt-6 max-w-[60ch] text-ink-soft">Drawn from the primary logo&apos;s exact curves, always #D58EA4. Numbers are reserved for real sequences and indexes: process steps, the three service divisions, case studies.</p>
      </Section>

      {/* Section heading on all tones */}
      <Section labelledBy="c-head-1">
        <Label>SectionHeading · paper</Label>
        <SectionHeading id="c-head-1" number={1} title="Creative studio" lead="Websites, social content and ads for small businesses that want to look established from day one." />
      </Section>
      <Section tone="ink" labelledBy="c-head-2">
        <p className="mb-6 border-b border-paper/20 pb-2 text-small font-extrabold text-paper/70">SectionHeading · ink (pink headline)</p>
        <SectionHeading id="c-head-2" number={2} title="Business studio" lead="LLC, EIN and ITIN application assistance, explained in plain English and Portuguese." />
      </Section>

      {/* Split panels */}
      <section aria-label="Split panels">
        <SplitPanel visual={<InsetFrame background={<TexturePlaceholder variant="pink" />} inset={<TexturePlaceholder variant="stone" />} />}>
          <div>
            <SectionNumber n={1} size="lg" />
            <h2 className="mt-6 text-h2">Websites</h2>
          </div>
          <SpecRows rows={[{ label: "Includes", value: "Design, build, SEO setup, GA4" }, { label: "From", value: "$499" }]} />
        </SplitPanel>
        <SplitPanel reverse tone="ink" visual={<TexturePlaceholder variant="ink" />}>
          <div>
            <SectionNumber n={2} size="lg" className="!text-paper" />
            <h2 className="mt-6 text-h2">Marketing</h2>
          </div>
          <p className="max-w-[40ch] text-paper/90">SplitPanel, reversed, on ink. Photo halves stay square-edged; the playful shapes are the logo, pills and stars.</p>
        </SplitPanel>
      </section>

      {/* Spec rows */}
      <Section labelledBy="c-spec">
        <Label>SpecRows</Label>
        <h2 id="c-spec" className="text-h2">Deliverables</h2>
        <SpecRows
          className="mt-8 max-w-3xl"
          rows={[
            { label: t("work.services"), value: "Custom website, quote flow, GA4 lead tracking" },
            { label: t("work.platform"), value: "Custom code · Netlify" },
            { label: t("work.industry"), value: "Residential cleaning" },
          ]}
        />
      </Section>

      {/* Projects */}
      <Section tone="butter" labelledBy="c-work">
        <Label>ProjectCard · placeholders until screenshots are added</Label>
        <h2 id="c-work" className="sr-only">Projects</h2>
        <div className="grid gap-12 md:grid-cols-3">
          {projects.map((p, i) => <ProjectCard key={p.slug} project={p} index={i + 1} texture={(["stone", "pink", "ink"] as const)[i]} />)}
        </div>
      </Section>

      {/* Process */}
      <Section labelledBy="c-process">
        <Label>ProcessSteps</Label>
        <h2 id="c-process" className="mb-10 text-h2">Our process</h2>
        <ProcessSteps steps={steps} stepLabel={t("process.step")} />
      </Section>

      {/* Pricing */}
      <Section tone="paper" labelledBy="c-pricing" className="border-t border-stone/40">
        <Label>PricingExplorer · PricingCard · ComparisonTable · FeesPanel</Label>
        <h2 id="c-pricing" className="mb-10 text-h2">Pricing</h2>
        <PricingExplorer />
      </Section>

      {/* FAQ */}
      <Section tone="butter" labelledBy="c-faq">
        <Label>FAQ</Label>
        <h2 id="c-faq" className="mb-10 text-h2">Questions</h2>
        <div className="max-w-3xl">
          <FAQ
            items={[
              { q: "Is the EIN free?", a: "Yes. The IRS issues EINs for free. Avora charges only for optional help preparing and submitting the application." },
              { q: "Do I own my website?", a: "Yes. Ownership terms are confirmed in your proposal before work starts." },
              { q: "Can you help me in Portuguese?", a: "Yes. Every service is available in English and Portuguese." },
            ]}
          />
        </div>
      </Section>

      {/* Forms */}
      <Section labelledBy="c-forms">
        <Label>Form fields · ServicePicker</Label>
        <h2 id="c-forms" className="mb-10 text-h2">Request a quote</h2>
        <div className="grid max-w-4xl gap-6 md:grid-cols-2">
          <TextInput label={t("form.name")} required name="name" autoComplete="name" />
          <TextInput label={t("form.email")} required type="email" name="email" autoComplete="email" defaultValue="camila@" error={t("form.errorEmail")} />
          <TextInput label={t("form.business")} name="business" optionalLabel={t("form.optional")} />
          <Select
            label={t("form.language")}
            name="language"
            required
            options={[{ value: "en", label: "English" }, { value: "pt", label: "Português" }, { value: "es", label: "Español" }]}
            defaultValue={locale}
          />
          <div className="md:col-span-2">
            <TextArea label={t("form.message")} hint={`${t("form.messageHint")} ${t("form.noSensitive")}`} required name="message" />
          </div>
          <div className="md:col-span-2"><ServicePicker defaultSelected={["business-website"]} /></div>
          <div className="md:col-span-2"><Checkbox label={t("form.consent")} name="consent" required /></div>
          <div><Button size="lg">{t("form.submit")}</Button></div>
        </div>
        <p className="mt-6 text-small text-ink-soft">Visual only — submission, validation and spam protection arrive in Phase 5.</p>
      </Section>

      {/* Notices */}
      <Section tone="butter" labelledBy="c-notice">
        <Label>Notice · Badge</Label>
        <h2 id="c-notice" className="sr-only">Notices</h2>
        <div className="grid max-w-4xl gap-6">
          <Notice title="Application assistance only" tone="legal">
            <p>Avora is not a law firm, tax advisory firm, IRS agent or Certifying Acceptance Agent, and does not provide legal or tax advice. EINs are free from the IRS; our fee covers optional preparation and submission help.</p>
          </Notice>
          <div className="flex flex-wrap items-center gap-3"><Badge>Most popular</Badge><Badge>New</Badge><StarMark className="size-6 text-pink" /></div>
        </div>
      </Section>

      {/* CTA */}
      <Section labelledBy="c-cta">
        <Label>CTABanner</Label>
        <h2 id="c-cta" className="sr-only">Call to action</h2>
        <CTABanner
          title="Ready to begin?"
          body="Book a free consultation and get a clear, fixed quote."
          actions={<><ButtonLink href="/contact" size="lg">Request a quote</ButtonLink><ButtonLink href="/pricing" size="lg" variant="secondary" className="!border-paper !text-paper hover:!bg-paper hover:!text-ink">See pricing</ButtonLink></>}
        />
      </Section>
    </>
  );
}
