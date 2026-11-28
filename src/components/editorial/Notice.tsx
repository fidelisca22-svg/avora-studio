import type { ReactNode } from "react";

/**
 * Bordered notice for legal disclaimers and fee notes. Left pink rule so it
 * reads as important without alarm colors.
 */
export function Notice({ title, children, tone = "info" }: { title?: string; children: ReactNode; tone?: "info" | "legal" }) {
  return (
    <aside
      className={`border-l-4 border-pink bg-paper p-5 md:p-6 ${tone === "legal" ? "text-small" : ""}`}
      aria-label={title}
    >
      {title && <p className="mb-2 font-extrabold">{title}</p>}
      <div className="space-y-2 [&_a]:link">{children}</div>
    </aside>
  );
}

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center whitespace-nowrap rounded-full bg-berry px-3 py-1 text-small font-extrabold text-paper">
      {children}
    </span>
  );
}
