import Link from "next/link";
import type { ComponentProps } from "react";

const BASE = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold no-underline cursor-pointer transition-colors";
const VARIANTS = {
  primary: "bg-acc text-white hover:bg-acc-deep",
  dark: "bg-ink text-white hover:bg-body",
  secondary: "bg-surf text-ink hover:bg-line",
} as const;
type Variant = keyof typeof VARIANTS;

export function ButtonLink({ variant = "primary", className = "", ...props }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link {...props} className={`${BASE} ${VARIANTS[variant]} ${className}`} />;
}

export function Button({ variant = "primary", className = "", type = "button", ...props }: ComponentProps<"button"> & { variant?: Variant }) {
  return <button type={type} {...props} className={`${BASE} ${VARIANTS[variant]} disabled:cursor-not-allowed disabled:opacity-50 ${className}`} />;
}

/** A plain link styled as a button, for file downloads and mail links. */
export function ButtonAnchor({ variant = "primary", className = "", ...props }: ComponentProps<"a"> & { variant?: Variant }) {
  return <a {...props} className={`${BASE} ${VARIANTS[variant]} ${className}`} />;
}
