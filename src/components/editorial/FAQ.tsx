import type { ReactNode } from "react";

/** Accessible FAQ built on <details>; works without JavaScript. */
export function FAQ({ items }: { items: { q: string; a: ReactNode }[] }) {
  return (
    <div className="border-t-2 border-[var(--rule,var(--color-berry))]">
      {items.map((it) => (
        <details key={it.q} className="group border-b border-[var(--rule,var(--color-berry))]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[1.1875rem] font-extrabold [&::-webkit-details-marker]:hidden">
            {it.q}
            <span
              aria-hidden="true"
              className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-current transition-transform duration-200 group-open:rotate-45"
            >
              <svg viewBox="0 0 12 12" className="size-3"><path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </span>
          </summary>
          <div className="max-w-[64ch] pb-6 opacity-90">{it.a}</div>
        </details>
      ))}
    </div>
  );
}
