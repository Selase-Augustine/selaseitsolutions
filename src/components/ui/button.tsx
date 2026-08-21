import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
const styles: Record<Variant, string> = {
  primary: "bg-blue-700 text-white shadow-sm hover:bg-blue-800 focus-visible:ring-blue-700",
  secondary: "border border-blue-200 bg-white text-blue-800 hover:bg-blue-50 focus-visible:ring-blue-700",
  ghost: "text-slate-700 hover:bg-slate-100 focus-visible:ring-slate-500",
};
const base = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

export function Button({ variant = "primary", className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button className={cn(base, styles[variant], className)} {...props} />;
}

export function ButtonLink({ href, children, variant = "primary", className, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children: ReactNode; variant?: Variant }) {
  return <Link href={href} className={cn(base, styles[variant], className)} {...props}>{children}</Link>;
}
