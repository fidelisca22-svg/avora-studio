import type { ReactNode } from "react";

/*
 * The pink curved parentheses from the primary logo, redrawn from its exact
 * curves (M125 38 C65 60 65 150 125 173 and its mirror) so they can wrap any
 * content. Height follows the font size; color is always brand pink #D58EA4.
 */
const LEFT = "M125 38 C65 60 65 150 125 173";
const RIGHT = "M595 38 C655 60 655 150 595 173";

function Paren({ side }: { side: "left" | "right" }) {
  return (
    <svg
      viewBox={side === "left" ? "74 32 57 147" : "589 32 57 147"}
      className="inline-block h-[1.05em] w-auto shrink-0 overflow-visible align-[-0.12em]"
      aria-hidden="true"
    >
      <path
        d={side === "left" ? LEFT : RIGHT}
        fill="none"
        stroke="#D58EA4"
        strokeWidth="11"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        style={{ strokeWidth: "max(2px, 0.075em)" }}
      />
    </svg>
  );
}

export function Parens({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-[0.03em] whitespace-nowrap ${className}`}>
      <Paren side="left" />
      <span>{children}</span>
      <Paren side="right" />
    </span>
  );
}

/** A section or step number in parentheses: (1), (2)… Use only for real sequences or indexes. */
export function SectionNumber({
  n,
  size = "lg",
  className = "",
  label,
}: {
  n: number;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  /** Read by screen readers instead of the bare number, e.g. "Step 2". */
  label?: string;
}) {
  const sizes = {
    sm: "text-[1.25rem]",
    md: "text-[2rem]",
    lg: "text-[clamp(2.5rem,1.8rem+2.5vw,4rem)]",
    xl: "text-[2.75rem] md:text-[clamp(3.5rem,2rem+5vw,6.5rem)]",
  };
  return (
    <span className={`font-display font-extrabold leading-none tracking-[-0.04em] ${sizes[size]} ${className}`}>
      <span aria-hidden={label ? true : undefined}>
        <Parens>{n}</Parens>
      </span>
      {label && <span className="sr-only">{label}</span>}
    </span>
  );
}

/** A single oversized parenthesis for compositions (decorative). Stretches to the box you give it; stroke stays even. */
export function ParenShape({ side, className = "" }: { side: "left" | "right"; className?: string }) {
  return (
    <svg
      viewBox={side === "left" ? "74 32 57 147" : "589 32 57 147"}
      className={className}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path d={side === "left" ? LEFT : RIGHT} fill="none" stroke="#D58EA4" strokeWidth="6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
