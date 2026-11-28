"use client";

import { useId, useState, type ReactNode } from "react";

/**
 * Phones only: hides the middle of a long text behind a "Keep reading" button
 * so the page doesn't feel endless. From md up the text is always shown.
 */
export function ReadMore({ children, more, less }: { children: ReactNode; more: string; less: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      <div id={id} className={`space-y-5 ${open ? "" : "max-md:hidden"}`}>{children}</div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="link tap md:hidden"
      >
        {open ? less : more}
      </button>
    </>
  );
}
