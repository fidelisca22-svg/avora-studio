import type { ReactNode } from "react";

/**
 * Hairline label/value rows, as in the "Deliverables" reference slide.
 * Use for case-study facts, package details and fee breakdowns.
 */
export function SpecRows({
  rows,
  className = "",
}: {
  rows: { label: ReactNode; value: ReactNode }[];
  className?: string;
}) {
  return (
    <dl className={`border-t-2 border-[var(--rule,var(--color-berry))] ${className}`}>
      {rows.map((r, i) => (
        <div
          key={i}
          className="grid gap-1 border-b border-[var(--rule,var(--color-berry))] py-4 sm:grid-cols-[minmax(8rem,14rem)_1fr] sm:gap-6"
        >
          <dt className="text-small font-extrabold tracking-wide">{r.label}</dt>
          <dd className="sm:text-right">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}
