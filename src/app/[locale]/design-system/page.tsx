import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { contrast } from "@/lib/contrast";
import { Button } from "@/components/ui/Button";
import { Logo, LogoSecondary, LogoSubmark, StarMark } from "@/components/brand/Logo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return { ...(await pageMetadata({ locale, path: "/design-system", noindex: true })), title: "Design system | Avora (internal)" };
}

const colors = [
  { token: "paper", hex: "#F9F8F2", role: "Page background" },
  { token: "butter", hex: "#F1F3B8", role: "Alternate sections, cards" },
  { token: "ink", hex: "#171717", role: "Text and headings" },
  { token: "ink-soft", hex: "#5C5650", role: "Secondary text" },
  { token: "pink", hex: "#D58EA4", role: "CTA fills, icons, stars" },
  { token: "berry", hex: "#6A393F", role: "Links, small pink text, hover" },
  { token: "stone", hex: "#E3E1D6", role: "Borders and decoration only" },
];

const verdict = (r: number) => (r >= 4.5 ? "AA text" : r >= 3 ? "Large text only" : "Decorative only");

const scale = [
  { name: "Display", cls: "text-display font-display", sample: "Bold beginnings" },
  { name: "H1", cls: "text-h1 font-display", sample: "Websites that work" },
  { name: "H2", cls: "text-h2 font-display", sample: "Our process" },
  { name: "H3", cls: "text-h3 font-extrabold", sample: "Business Website" },
  { name: "Body", cls: "text-body", sample: "We help small businesses launch with a clear site, steady marketing and the paperwork done right." },
  { name: "Small", cls: "text-small", sample: "Government fees are paid separately." },
];

// Internal review page (noindex). Remove or protect before launch.
export default async function DesignSystem({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="container-site space-y-20 py-16">
      <header>
        <h1 className="text-h1">Design system</h1>
        <p className="mt-3 max-w-[60ch] text-ink-soft">
          Tokens live in <code className="font-bold">src/styles/tokens.css</code>. Contrast ratios below are computed live.
        </p>
      </header>

      <section aria-labelledby="ds-color">
        <h2 id="ds-color" className="text-h2">Color</h2>
        <div className="relative mt-8 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ink">
                <th className="py-3 pr-4">Swatch</th>
                <th className="py-3 pr-4">Token</th>
                <th className="py-3 pr-4">Role</th>
                <th className="py-3 pr-4">On paper</th>
                <th className="py-3">Use as text?</th>
              </tr>
            </thead>
            <tbody>
              {colors.map((c) => {
                const r = contrast(c.hex, "#F9F8F2");
                return (
                  <tr key={c.token} className="border-b border-stone/50">
                    <td className="py-3 pr-4"><span className="block h-10 w-16 rounded-xl border border-stone/60" style={{ background: c.hex }} /></td>
                    <td className="py-3 pr-4 font-bold">{c.token}<span className="block text-small font-normal text-ink-soft">{c.hex}</span></td>
                    <td className="py-3 pr-4">{c.role}</td>
                    <td className="py-3 pr-4 tabular-nums">{c.token === "paper" ? "—" : `${r.toFixed(2)}:1`}</td>
                    <td className="py-3">{c.token === "paper" ? "—" : verdict(r)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="ds-type">
        <h2 id="ds-type" className="text-h2">Typography</h2>
        <p className="mt-3 text-ink-soft">Inter Tight 800, uppercase, for Display–H2. Nunito for everything else.</p>
        <dl className="mt-8 space-y-8">
          {scale.map((s) => (
            <div key={s.name} className="grid gap-2 border-t border-stone/50 pt-4 md:grid-cols-[8rem_1fr]">
              <dt className="font-bold text-ink-soft">{s.name}</dt>
              <dd className={`${s.cls} max-w-[68ch]`}>{s.sample}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="ds-buttons">
        <h2 id="ds-buttons" className="text-h2">Buttons and focus</h2>
        <p className="mt-3 text-ink-soft">Tab through these to see the focus ring.</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button>Request a quote</Button>
          <Button variant="secondary">See our work</Button>
          <Button variant="ghost">Compare packages</Button>
          <Button disabled>Disabled</Button>
        </div>
        <p className="mt-6">Inline text link: <a href="#ds-buttons" className="link">read the fee details</a>.</p>
      </section>

      <section aria-labelledby="ds-shape">
        <h2 id="ds-shape" className="text-h2">Shape and brand marks</h2>
        <div className="mt-8 flex flex-wrap items-end gap-8">
          <div className="h-28 w-44 rounded-[var(--radius-card)] bg-butter p-4 font-bold">Card · 24px</div>
          <div className="rounded-full bg-ink px-6 py-3 font-bold text-paper">Pill</div>
          <StarMark className="size-14 text-pink" />
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <figure className="rounded-[var(--radius-card)] bg-paper p-6 ring-1 ring-stone/50"><Logo className="h-16 w-auto" /><figcaption className="mt-3 text-small">Primary — header, documents</figcaption></figure>
          <figure className="rounded-[var(--radius-card)] bg-ink p-6"><Logo tone="reverse" className="h-16 w-auto" /><figcaption className="mt-3 text-small text-paper">Primary, reversed</figcaption></figure>
          <figure className="rounded-[var(--radius-card)] bg-ink p-6"><LogoSecondary tone="reverse" className="size-28" /><figcaption className="mt-3 text-small text-paper">Secondary — footer, stamps</figcaption></figure>
          <figure className="rounded-[var(--radius-card)] bg-butter p-6"><LogoSubmark className="size-20" /><figcaption className="mt-3 text-small">Submark — favicon, social avatar</figcaption></figure>
        </div>
      </section>
    </div>
  );
}
