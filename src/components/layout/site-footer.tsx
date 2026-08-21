import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Logo } from "@/components/layout/logo";
import { futureNavigation, primaryNavigation, siteConfig } from "@/config/site";

export function SiteFooter() {
  return <footer className="border-t border-slate-200 bg-slate-950 text-slate-300"><Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4"><div className="[&_span]:!text-white"><Logo /><p className="mt-5 max-w-xs text-sm leading-6 text-slate-400">Practical technology guidance and solutions for people and organisations in Ghana.</p></div><FooterGroup title="Quick links" links={primaryNavigation.slice(0, 4)} /><FooterGroup title="Resources" links={futureNavigation} /><div><h2 className="text-sm font-bold uppercase tracking-widest text-white">Contact</h2><p className="mt-4 text-sm leading-6">WhatsApp, email and Telegram details will appear here once configured.</p><p className="mt-3 text-sm">{siteConfig.locations.join(" · ")}</p></div></Container><div className="border-t border-slate-800"><Container className="flex flex-col gap-3 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} Selase I.T. Solutions. All rights reserved.</p><div className="flex gap-4"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div></Container></div></footer>;
}

function FooterGroup({ title, links }: { title: string; links: ReadonlyArray<{ label: string; href: string }> }) { return <div><h2 className="text-sm font-bold uppercase tracking-widest text-white">{title}</h2><ul className="mt-4 space-y-3 text-sm">{links.map((item) => <li key={item.href}><Link className="hover:text-white" href={item.href}>{item.label}</Link></li>)}</ul></div>; }
