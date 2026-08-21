import { ArrowDown, ArrowRight, BadgeCheck, HeartHandshake, MessageCircle, ScanSearch, Sparkles } from "lucide-react";
import { Container, Section } from "@/components/layout/container";
import { HowItWorks } from "@/components/home/how-it-works";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/config/site";
import { SolutionFinder } from "@/features/solutions/solution-finder";
import { createWhatsAppUrl } from "@/lib/utils";

const principles = [
  { icon: ScanSearch, title: "Start with the problem", text: "You do not need to know the technical name of a service before asking for help." },
  { icon: Sparkles, title: "Make the next step clear", text: "We translate technology needs into practical options you can understand." },
  { icon: HeartHandshake, title: "Build with integrity", text: "Recommendations should fit the real need—not add complexity for its own sake." },
];

export function HomePage() {
  const whatsappHref = createWhatsAppUrl("Hello Selase I.T. Solutions, I visited your website and would like help with a technology challenge.");
  const schema = { "@context": "https://schema.org", "@type": "Organization", name: siteConfig.name, url: siteConfig.url, slogan: siteConfig.slogan, description: siteConfig.description, areaServed: siteConfig.locations };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <section className="relative overflow-hidden border-b border-slate-200 bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_15%,rgba(37,99,235,.4),transparent_32%),radial-gradient(circle_at_10%_90%,rgba(30,64,175,.24),transparent_30%)]" aria-hidden="true" />
      <Container className="relative grid min-h-[calc(100svh-5rem)] items-center gap-14 py-20 lg:grid-cols-[1.2fr_.8fr] lg:py-28">
        <div><p className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[.18em] text-blue-200"><BadgeCheck className="size-4" aria-hidden="true" /> Your practical technology partner</p><h1 className="mt-7 max-w-4xl text-5xl font-black leading-[.96] tracking-[-.055em] text-balance sm:text-6xl lg:text-7xl">What’s Your Technology Challenge Today?</h1><p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">Tell us what you need help with and we’ll guide you towards the right solution—clearly, practically and without unnecessary jargon.</p><div className="mt-9 flex flex-col gap-3 sm:flex-row"><ButtonLink href="#solution-finder" className="bg-blue-600 hover:bg-blue-500">Find My Solution <ArrowDown className="size-4" aria-hidden="true" /></ButtonLink><ButtonLink href={whatsappHref} variant="secondary" target={whatsappHref.startsWith("https://") ? "_blank" : undefined} rel="noreferrer"><MessageCircle className="size-4" aria-hidden="true" /> Chat on WhatsApp</ButtonLink></div><p className="mt-5 text-sm text-slate-400">For businesses, churches, NGOs and individuals in Accra, Kumasi and beyond.</p></div>
        <div className="relative mx-auto w-full max-w-md"><div className="absolute -inset-6 rounded-[2.5rem] border border-blue-300/10" aria-hidden="true" /><div className="relative rounded-3xl border border-white/10 bg-white/[.07] p-7 backdrop-blur"><p className="text-xs font-bold uppercase tracking-[.2em] text-blue-300">A simpler place to begin</p><p className="mt-6 text-2xl font-bold leading-tight">“I know what is going wrong. I just don’t know which technology service I need.”</p><div className="my-7 h-px bg-white/10" /><p className="leading-7 text-slate-300">That is enough. Start with your situation and let the solution finder narrow down a practical direction.</p><a href="#solution-finder" className="mt-6 inline-flex items-center gap-2 font-bold text-blue-300 hover:text-blue-200">Start with the challenge <ArrowRight className="size-4" aria-hidden="true" /></a></div></div>
      </Container>
    </section>

    <Section id="solution-finder" className="scroll-mt-20 bg-slate-50"><Container><div className="mx-auto mb-10 max-w-3xl text-center"><p className="text-sm font-bold uppercase tracking-[.2em] text-blue-700">Find your starting point</p><h2 className="mt-4 text-4xl font-black tracking-[-.04em] text-slate-950 sm:text-5xl">Who are you?</h2><p className="mt-5 text-lg leading-8 text-slate-600">Choose a path and answer a few simple questions. You’ll get a possible solution and a ready-to-review WhatsApp message.</p></div><SolutionFinder whatsappNumber={siteConfig.whatsappNumber} /></Container></Section>

    <Section><Container><div className="max-w-2xl"><p className="text-sm font-bold uppercase tracking-[.2em] text-blue-700">How it works</p><h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">From challenge to a practical next step</h2></div><div className="mt-10"><HowItWorks /></div></Container></Section>

    <Section className="border-y border-slate-200 bg-blue-50"><Container><div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-start"><div><p className="text-sm font-bold uppercase tracking-[.2em] text-blue-700">Technology made simple</p><h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">Advice before complexity.</h2><p className="mt-5 leading-7 text-slate-600">A useful technology partner listens first, explains the options, and helps identify a sensible way forward.</p></div><div className="grid gap-4 md:grid-cols-3">{principles.map(({ icon: Icon, title, text }) => <Card key={title} className="h-full"><Icon className="size-7 text-blue-700" aria-hidden="true" /><h3 className="mt-6 text-lg font-bold text-slate-950">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{text}</p></Card>)}</div></div></Container></Section>

    <Section><Container><div className="overflow-hidden rounded-3xl bg-blue-700 px-6 py-12 text-center text-white sm:px-12 sm:py-16"><p className="text-sm font-bold uppercase tracking-[.2em] text-blue-200">Not sure where to begin?</p><h2 className="mx-auto mt-4 max-w-3xl text-3xl font-black tracking-tight sm:text-5xl">Start with the challenge. We’ll help make the technology clearer.</h2><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><ButtonLink href="#solution-finder" className="bg-white text-blue-800 hover:bg-blue-50">Find My Solution</ButtonLink><ButtonLink href={whatsappHref} variant="secondary" target={whatsappHref.startsWith("https://") ? "_blank" : undefined} rel="noreferrer">Chat on WhatsApp</ButtonLink></div></div></Container></Section>
  </>;
}
