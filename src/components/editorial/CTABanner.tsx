import type { ReactNode } from "react";

/** Closing call to action on ink — pink headline (large text, passes contrast). */
export function CTABanner({ title, body, actions }: { title: ReactNode; body?: ReactNode; actions: ReactNode }) {
  return (
    <div className="grid gap-10 bg-butter p-8 text-ink md:grid-cols-[1.4fr_1fr] md:items-end md:p-14">
      <div>
        <h2 className="text-h1">{title}</h2>
        {body && <p className="mt-5 max-w-[48ch] text-ink">{body}</p>}
      </div>
      <div className="flex flex-wrap gap-4 md:justify-end">{actions}</div>
    </div>
  );
}
