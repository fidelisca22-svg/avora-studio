import type { ReactNode } from "react";

/**
 * Slide layout from the reference deck: framed panels with a gap between
 * them on a stone page. Desktop slides are 16:9-ish; on phones each half
 * stacks.
 */
export function Deck({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-3 bg-white p-3 md:gap-5 md:p-5">{children}</div>;
}

export function Slide({
  children,
  tone = "paper",
  label,
  id,
  compact = false,
  split = "even",
}: {
  children: ReactNode;
  tone?: "paper" | "butter" | "ink" | "berry";
  /** Column ratio on desktop. */
  split?: "even" | "7-5" | "5-7";
  label?: string;
  id?: string;
  /** Shorter slide for text-only panels (e.g. the closing CTA). */
  compact?: boolean;
}) {
  const t = {
    paper: "bg-paper text-ink [--heading:var(--color-ink)]",
    butter: "bg-butter text-ink [--heading:var(--color-ink)]",
    ink: "bg-ink text-paper [--heading:var(--color-paper)]",
    berry: "bg-berry text-paper [--heading:var(--color-paper)]",
  }[tone];
  return (
    <section
      id={id}
      aria-labelledby={label}
      className={`relative mx-auto grid w-full max-w-[110rem] overflow-hidden ring-1 ring-stone ${compact ? "" : "md:min-h-[min(56.25vw,52rem)]"} ${{ even: "md:grid-cols-2", "7-5": "md:grid-cols-[7fr_5fr]", "5-7": "md:grid-cols-[5fr_7fr]" }[split]} ${t}`}
    >
      {children}
    </section>
  );
}

/** One half of a slide. `bleed` = photo half (no padding). */
export function Half({
  children,
  bleed = false,
  className = "",
}: {
  children: ReactNode;
  bleed?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative min-w-0 ${
        bleed ? "aspect-[4/5] md:aspect-auto" : "flex flex-col p-7 sm:p-10 lg:p-14 xl:p-16"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/** Short tagline in the reference style: small, bold, uppercase, right-aligned. Keep it under ~8 words. */
export function Blurb({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`max-w-[22ch] text-right text-[0.8125rem] font-extrabold uppercase leading-[1.15] tracking-[0.01em] ${className}`}>
      {children}
    </p>
  );
}

/** Framed inset photo that sits on top of a bleed photo or straddles the seam. */
export function Inset({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`absolute overflow-hidden shadow-[0_30px_60px_-30px_rgb(59_42_32/0.6)] ${className}`}>{children}</div>;
}
