import type { Metadata } from "next";
import { ArrowRight, Handshake, ShieldCheck } from "lucide-react";
import { ClientCard } from "@/components/clients/client-card";
import { Container, Section } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { clients } from "@/data/clients";

export const metadata: Metadata = {
  title: "Clients",
  description: "The Selase I.T. Solutions client showcase is awaiting approved logos and verified project relationship details.",
  alternates: { canonical: "/clients" },
  robots: { index: false, follow: true },
};

export default function ClientsPage() {
  return <>
    <section className="border-b border-slate-200 bg-slate-950 py-20 text-white sm:py-28"><Container><p className="text-sm font-bold uppercase tracking-[.2em] text-blue-300">Relationships built through practical work</p><h1 className="mt-5 max-w-4xl text-5xl font-black tracking-[-.05em] text-balance sm:text-7xl">Clients and project relationships</h1><p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">Only organisations named in the approved project brief appear here. Logos, project categories, testimonials and case-study links remain unpublished until verified and approved.</p></Container></section>

    <Section className="bg-blue-50"><Container><div className="grid gap-8 lg:grid-cols-[.75fr_1.25fr] lg:items-center"><div><ShieldCheck className="size-9 text-blue-700" aria-hidden="true" /><p className="mt-6 text-sm font-bold uppercase tracking-[.2em] text-blue-700">Showcase standard</p><h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950">Recognition with permission and context.</h2></div><div className="rounded-2xl border border-blue-200 bg-white p-6 sm:p-8"><p className="leading-8 text-slate-600">A complete client entry should include an approved logo, verified project category, approved testimonial where available, and a link to a real case study. Missing pieces stay visible as content requirements rather than being filled with assumptions.</p></div></div></Container></Section>

    <Section><Container><div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-sm font-bold uppercase tracking-[.2em] text-blue-700">Named relationships</p><h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950">Supporting details pending approval</h2></div><span className="w-fit rounded-full bg-amber-100 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-900">Content verification pending</span></div><div className="mt-10 grid gap-6 md:grid-cols-2">{clients.map((client) => <ClientCard key={client.id} client={client} />)}</div></Container></Section>

    <Section className="border-t border-slate-200 bg-slate-50"><Container><div className="rounded-3xl bg-blue-700 px-6 py-12 text-center text-white sm:px-12 sm:py-16"><Handshake className="mx-auto size-9 text-blue-200" aria-hidden="true" /><h2 className="mx-auto mt-5 max-w-3xl text-3xl font-black tracking-tight sm:text-4xl">Looking for a technology partner who starts by understanding the problem?</h2><ButtonLink href="/#solution-finder" className="mt-8 bg-white text-blue-800 hover:bg-blue-50">Find My Solution <ArrowRight className="size-4" aria-hidden="true" /></ButtonLink></div></Container></Section>
  </>;
}

