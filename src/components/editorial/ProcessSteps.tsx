import { SectionNumber } from "./Parens";

export type Step = { title: string; body: string };

/** Ordered process — a real sequence, so it earns the (1)…(n) numbers. */
export function ProcessSteps({ steps, stepLabel = "Step" }: { steps: Step[]; stepLabel?: string }) {
  return (
    <ol className={`grid gap-x-8 gap-y-8 border-t-2 border-[var(--rule,var(--color-berry))] pt-8 sm:grid-cols-2 md:gap-y-12 md:pt-10 ${({ 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" } as Record<number, string>)[steps.length] ?? "lg:grid-cols-5"}`}>
      {steps.map((s, i) => (
        <li key={s.title} className="flex flex-col gap-3 md:gap-4">
          {/* Phones: number and title share one line */}
          <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-4">
            <SectionNumber n={i + 1} size="md" label={`${stepLabel} ${i + 1}`} />
            <h3 className="text-h3">{s.title}</h3>
          </div>
          <p className="opacity-85">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
