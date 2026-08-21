import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Logo } from "@/components/layout/logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ButtonLink } from "@/components/ui/button";
import { primaryNavigation } from "@/config/site";

export function SiteHeader() {
  return <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur"><Container className="flex min-h-20 items-center justify-between gap-6"><Logo /><nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">{primaryNavigation.map((item) => <Link key={item.href} href={item.href} className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-950">{item.label}</Link>)}</nav><div className="hidden lg:block"><ButtonLink href="/#solution-finder">Find a solution <ArrowUpRight className="size-4" aria-hidden="true" /></ButtonLink></div><MobileNav /></Container></header>;
}

