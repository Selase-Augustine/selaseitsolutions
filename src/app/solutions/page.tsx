import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, BriefcaseBusiness, Building2, Church, CircleUserRound, MessageCircleQuestion } from "lucide-react";
import { AudienceSolutionSection } from "@/components/solutions/audience-solution-section";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { audiences } from "@/data/solutions";
import { siteConfig } from "@/config/site";
import type { Audience } from "@/types/solutions";

export const metadata: Metadata = {
  title: "Solutions Built Around Your Needs",
  description: "Explore practical technology solutions for individuals, businesses, churches and NGOs—starting with the challenge you need to solve.",
  alternates: { canonical: "/solutions" },
  openGraph: { title: `Solutions Built Around Your Needs | ${siteConfig.name}`, description: "Start with your technology challenge and explore practical solution paths for people and organisations.", url: "/solutions" },
  twitter: { card: "summary_large_image", title: `Solutions Built Around Your Needs | ${siteConfig.name}`, description: "Problem-focused technology guidance for individuals, businesses, churches and NGOs." },
};

const iconByAudience = { individual: CircleUserRound, business: BriefcaseBusiness, church: Church, ngo: Building2 };
const jumpCards = [
  { id: "individual", label: "I am an Individual", text: "Help with devices, software, design, websites, CAD or technical decisions." },
  { id: "business", label: "I represent a Business", text: "Improve visibility, operations, IT support or build a digital solution." },
  { id: "church", label: "I represent a Church", text: "Strengthen websites, records, membership, communication and IT support." },
  { id: "ngo", label: "I represent an NGO", text: "Support digital presence, data, reporting, communications and team technology." },
] as const;

export default function SolutionsPage() {
  const orderedAudiences = jumpCards.map((card) => audiences.find((audience) => audience.id === card.id)).filter((audience): audience is Audience => Boolean(audience));
  const schema = { "@context": "https://schema.org", "@type": "ItemList", name: "Selase I.T. Solutions audience solutions", itemListElement: orderedAudiences.map((audience, index) => ({ "@type": "ListItem", position: index + 1, name: `Solutions for ${audience.label}`, url: `${siteConfig.url}/solutions#${audience.id}` })) };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <section className="border-b border-slate-200 bg-[radial-gradient(circle_at_80%_20%,#dbeafe,transparent_32%)] py-20 sm:py-28"><Container><p className="text-sm font-bold uppercase tracking-[.2em] text-blue-700">Practical paths forward</p><h1 className="mt-5 max-w-5xl text-5xl font-black tracking-[-.05em] text-slate-950 text-balance sm:text-7xl">Solutions Built Around Your Needs</h1><p className="mt-7 max-w-3xl text-lg leading-8 text-slate-600 sm:text-xl">You do not need to begin with a service name. Start with who you are, what you want to achieve and the problem standing in your way.</p><ButtonLink href="/#solution-finder" className="mt-8">Find My Solution <MessageCircleQuestion className="size-4" aria-hidden="true" /></ButtonLink></Container></section>

    <section className="bg-slate-950 py-10 text-white" aria-labelledby="choose-path"><Container><h2 id="choose-path" className="sr-only">Choose your audience</h2><div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">{jumpCards.map((card) => { const Icon = iconByAudience[card.id]; return <Link key={card.id} href={`#${card.id}`} className="group rounded-2xl border border-white/10 bg-white/[.06] p-5 transition hover:border-blue-300/40 hover:bg-white/[.1]"><Icon className="size-6 text-blue-300" aria-hidden="true" /><span className="mt-5 flex items-center justify-between gap-3 font-bold"><span>{card.label}</span><ArrowDown className="size-4 shrink-0 transition-transform group-hover:translate-y-1" aria-hidden="true" /></span><span className="mt-2 block text-sm leading-6 text-slate-400">{card.text}</span></Link>; })}</div></Container></section>

    <Container>{orderedAudiences.map((audience) => <AudienceSolutionSection key={audience.id} audience={audience} icon={iconByAudience[audience.id]} eyebrow={jumpCards.find((card) => card.id === audience.id)?.label || audience.label} note={audience.id === "church" ? "Selase I.T. Solutions is developing a Catholic church management platform. Its suitability for a particular church will depend on the church’s verified needs and the platform’s current development status." : undefined} />)}</Container>

    <section className="border-t border-slate-200 bg-blue-700 py-16 text-white"><Container className="text-center"><p className="text-sm font-bold uppercase tracking-[.2em] text-blue-200">Still deciding?</p><h2 className="mx-auto mt-4 max-w-3xl text-4xl font-black tracking-tight">Describe the challenge in your own words.</h2><p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">The solution finder can help narrow the options and prepare a WhatsApp message you can review.</p><ButtonLink href="/#solution-finder" className="mt-8 bg-white text-blue-800 hover:bg-blue-50">Tell Us Your Challenge</ButtonLink></Container></section>
  </>;
}

