import { getTranslations } from "next-intl/server";
import { site } from "@/data/site";
import { Link } from "@/i18n/navigation";

type Section = { h: string; p: string[]; links?: { label: string; href: string }[] };
type Kind = "privacy" | "terms" | "disclaimer";

const OTHER: Record<Kind, { kind: Kind; href: "/privacy" | "/terms" | "/disclaimer" }[]> = {
  privacy: [{ kind: "terms", href: "/terms" }, { kind: "disclaimer", href: "/disclaimer" }],
  terms: [{ kind: "privacy", href: "/privacy" }, { kind: "disclaimer", href: "/disclaimer" }],
  disclaimer: [{ kind: "privacy", href: "/privacy" }, { kind: "terms", href: "/terms" }],
};
const TITLE: Record<Kind, string> = { privacy: "privacy", terms: "terms", disclaimer: "disclaimer" };

/** Privacy Policy, Terms of Service and Service Disclaimer. Text lives in messages/*.json → "legal". */
export async function LegalPage({ kind }: { kind: Kind }) {
  const t = await getTranslations("legal");
  const pages = await getTranslations("pages");
  const fill = (s: string) => s.replaceAll("{email}", site.email).replaceAll("{phone}", site.phone);
  const sections = t.raw(`${kind}.sections`) as Section[];

  return (
    <section className="mx-auto w-full max-w-[110rem] bg-paper px-7 py-14 ring-1 ring-stone sm:px-10 md:py-24 lg:px-14 xl:px-16 [container-type:inline-size]">
      <h1 className="max-w-[14ch] text-[length:min(var(--text-h1),13cqi)] leading-[0.95]">{pages(TITLE[kind])}</h1>
      <p className="mt-6 text-small font-bold text-berry">{t("updated")}</p>
      <p className="mt-6 max-w-[62ch] text-[1.125rem] leading-relaxed md:text-[1.25rem]">{fill(t(`${kind}.intro`))}</p>

      <ol className="mt-12 max-w-[70ch] border-t-2 border-ink md:mt-16">
        {sections.map((s, i) => (
          <li key={s.h} className="grid gap-3 border-b border-ink/15 py-8 md:grid-cols-[3.5rem_1fr] md:gap-6">
            <span className="font-display text-h3 text-pink" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h2 className="font-sans text-[1.25rem] font-extrabold normal-case tracking-normal md:text-[1.375rem]">{s.h}</h2>
              <div className="mt-3 space-y-3 leading-relaxed">
                {s.p.map((p) => <p key={p}>{fill(p)}</p>)}
              </div>
              {s.links && (
                <ul className="mt-4 space-y-1">
                  {s.links.map((l) => (
                    <li key={l.href}><a href={l.href} target="_blank" rel="noopener noreferrer" className="link tap">{l.label} ↗</a></li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-10 max-w-[62ch] font-bold">
        {t("contactLine", { email: site.email, phone: site.phone })}
      </p>
      <p className="mt-6 flex flex-wrap gap-x-6">
        {OTHER[kind].map((o) => (
          <Link key={o.kind} href={o.href} className="link tap">{pages(TITLE[o.kind])}</Link>
        ))}
      </p>
    </section>
  );
}
