import type { ReactNode } from "react";
import { SectionNumber } from "./Parens";

export type Tone = "paper" | "butter" | "ink";

const tones: Record<Tone, string> = {
  paper: "bg-paper text-ink",
  butter: "bg-butter text-ink",
  // On ink, large headlines may use brand pink (4.4:1 — passes for large text)
  ink: "bg-ink text-paper [--heading:var(--color-pink)] [--rule:var(--color-pink)]",
};

export function Section({
  tone = "paper",
  id,
  className = "",
  children,
  labelledBy,
}: {
  tone?: Tone;
  id?: string;
  className?: string;
  children: ReactNode;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} data-tone={tone} className={`${tones[tone]} py-16 md:py-24 ${className}`}>
      <div className="container-site">{children}</div>
    </section>
  );
}

/**
 * Editorial section header: optional (n) number, big grotesk headline,
 * optional short lead. Headline id lets the <Section> be labelled.
 */
export function SectionHeading({
  id,
  number,
  title,
  lead,
  as: Tag = "h2",
  size = "h2",
  className = "",
}: {
  id?: string;
  number?: number;
  title: ReactNode;
  lead?: ReactNode;
  as?: "h1" | "h2";
  size?: "display" | "h1" | "h2";
  className?: string;
}) {
  const sizeClass = { display: "text-display", h1: "text-h1", h2: "text-h2" }[size];
  return (
    <header className={`grid gap-6 md:grid-cols-[1fr_auto] md:items-end ${className}`}>
      <div>
        <Tag id={id} className={`${sizeClass} text-[var(--heading,var(--color-ink))]`}>
          {title}
        </Tag>
        {lead && <p className="mt-5 max-w-[56ch] text-[1.1875rem] leading-relaxed opacity-85">{lead}</p>}
      </div>
      {number !== undefined && (
        <SectionNumber n={number} className="md:justify-self-end" />
      )}
    </header>
  );
}
