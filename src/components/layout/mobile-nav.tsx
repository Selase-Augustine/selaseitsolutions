"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { primaryNavigation } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  return <div className="lg:hidden"><button onClick={() => setOpen(true)} className="rounded-xl border border-slate-200 p-2.5 text-slate-800" aria-expanded={open} aria-controls="mobile-menu" aria-label="Open navigation"><Menu aria-hidden="true" /></button>{open && <div className="fixed inset-0 z-50 bg-slate-950/40" onClick={() => setOpen(false)}><aside id="mobile-menu" className="ml-auto flex h-full w-[min(88vw,24rem)] flex-col bg-white p-6 shadow-2xl" aria-label="Mobile navigation" onClick={(event) => event.stopPropagation()}><button onClick={() => setOpen(false)} className="ml-auto rounded-xl p-2 text-slate-700" aria-label="Close navigation"><X aria-hidden="true" /></button><nav className="mt-8 flex flex-col gap-2">{primaryNavigation.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-800">{item.label}</Link>)}</nav><ButtonLink href="/#solution-finder" className="mt-auto">Find a solution</ButtonLink></aside></div>}</div>;
}

