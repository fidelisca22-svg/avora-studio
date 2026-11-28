"use client";

import { useId, type ComponentProps, type ReactNode } from "react";

const control =
  "w-full rounded-[var(--radius-field)] border-2 border-ink/30 bg-paper px-4 py-3 text-ink " +
  "placeholder:text-ink-soft/80 transition-colors hover:border-ink/60 " +
  "focus:border-ink focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink " +
  "aria-[invalid=true]:border-berry";

type FieldShellProps = {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  optionalLabel?: string;
  children: (ids: { id: string; describedBy?: string }) => ReactNode;
};

/** Label + hint + error wiring (aria-describedby, aria-invalid) shared by every control. */
export function Field({ label, hint, error, required, optionalLabel = "optional", children }: FieldShellProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errId = error ? `${id}-err` : undefined;
  const describedBy = [hintId, errId].filter(Boolean).join(" ") || undefined;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-extrabold">
        {label}
        {!required && <span className="ml-1.5 font-semibold text-ink-soft">({optionalLabel})</span>}
      </label>
      {hint && <p id={hintId} className="-mt-1 text-small text-ink-soft">{hint}</p>}
      {children({ id, describedBy })}
      {error && (
        <p id={errId} className="flex items-center gap-2 text-small font-bold text-berry" role="alert">
          <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="currentColor" /><path d="M8 4.5v4M8 11v.5" stroke="#F9F8F2" strokeWidth="2" strokeLinecap="round" /></svg>
          {error}
        </p>
      )}
    </div>
  );
}

type Common = { label: string; hint?: string; error?: string; optionalLabel?: string };

export function TextInput({ label, hint, error, required, optionalLabel, ...props }: Common & ComponentProps<"input">) {
  return (
    <Field label={label} hint={hint} error={error} required={required} optionalLabel={optionalLabel}>
      {({ id, describedBy }) => (
        <input id={id} required={required} aria-invalid={error ? true : undefined} aria-describedby={describedBy} className={control} {...props} />
      )}
    </Field>
  );
}

export function TextArea({ label, hint, error, required, optionalLabel, ...props }: Common & ComponentProps<"textarea">) {
  return (
    <Field label={label} hint={hint} error={error} required={required} optionalLabel={optionalLabel}>
      {({ id, describedBy }) => (
        <textarea id={id} rows={5} required={required} aria-invalid={error ? true : undefined} aria-describedby={describedBy} className={`${control} resize-y`} {...props} />
      )}
    </Field>
  );
}

export function Select({
  label, hint, error, required, optionalLabel, options, ...props
}: Common & ComponentProps<"select"> & { options: { value: string; label: string }[] }) {
  return (
    <Field label={label} hint={hint} error={error} required={required} optionalLabel={optionalLabel}>
      {({ id, describedBy }) => (
        <div className="relative">
          <select id={id} required={required} aria-invalid={error ? true : undefined} aria-describedby={describedBy} className={`${control} appearance-none pr-12`} {...props}>
            {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <svg viewBox="0 0 12 12" className="pointer-events-none absolute right-4 top-1/2 size-3 -translate-y-1/2" aria-hidden="true">
            <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      )}
    </Field>
  );
}

export function Checkbox({ label, ...props }: { label: ReactNode } & ComponentProps<"input">) {
  const id = useId();
  return (
    <div className="flex items-start gap-3">
      <input
        id={id}
        type="checkbox"
        className="mt-0.5 size-6 shrink-0 cursor-pointer appearance-none rounded-md border-2 border-ink bg-paper bg-center bg-no-repeat checked:border-ink checked:bg-ink checked:bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 16 16%22><path d=%22M3 8.5l3 3 7-7%22 fill=%22none%22 stroke=%22%23FFF9F3%22 stroke-width=%222.4%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22/></svg>')]"
        {...props}
      />
      <label htmlFor={id} className="cursor-pointer">{label}</label>
    </div>
  );
}
