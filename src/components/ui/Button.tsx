import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full text-center font-extrabold " +
  "transition-[background-color,color,transform,box-shadow] duration-200 ease-[var(--ease-out-soft)] " +
  "active:translate-y-px disabled:opacity-50 disabled:pointer-events-none min-h-11";

/*
 * Contrast (WCAG 2.2):
 * - primary: ink on pink ≈ 4.4:1 → text is 19px+ extra-bold (large text, passes)
 * - primary hover: paper on berry ≈ 4.9:1 (passes)
 * - secondary: ink on paper ≈ 13:1
 */
const variants: Record<Variant, string> = {
  primary:
    "bg-pink text-ink text-[1.1875rem] hover:bg-berry hover:text-paper",
  secondary:
    "border-2 border-ink text-ink text-[1.1875rem] hover:border-pink hover:bg-pink hover:text-ink",
  ghost: "text-ink underline decoration-2 underline-offset-4 hover:text-berry",
};

const sizes: Record<Size, string> = {
  md: "px-6 py-2.5",
  lg: "px-8 py-3.5",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `${base} ${variants[variant]} ${variant === "ghost" ? "" : sizes[size]} ${extra}`;
}

type LinkProps = ComponentProps<typeof Link> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

export function ButtonLink({ variant, size, className = "", children, ...props }: LinkProps) {
  return (
    <Link {...props} className={buttonClasses(variant, size, className)}>
      {children}
    </Link>
  );
}

type NativeProps = ComponentProps<"button"> & { variant?: Variant; size?: Size };

export function Button({ variant, size, className = "", type = "button", ...props }: NativeProps) {
  return <button type={type} {...props} className={buttonClasses(variant, size, className)} />;
}
