import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Container, Section } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { projects } from "@/data/projects";
import { siteConfig } from "@/config/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found", robots: { index: false, follow: false } };
  return { title: project.name, description: project.problem, alternates: { canonical: `/projects/${project.slug}` }, openGraph: { title: `${project.name} | ${siteConfig.name}`, description: project.solution, url: `/projects/${project.slug}` } };
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const schema = { "@context": "https://schema.org", "@type": "CreativeWork", name: project.name, creator: { "@type": "Organization", name: siteConfig.name }, about: project.category, description: project.solution, url: `${siteConfig.url}/projects/${project.slug}` };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <section className="border-b border-slate-200 bg-slate-950 py-16 text-white sm:py-24"><Container><ButtonLink href="/projects" variant="ghost" className="-ml-3 text-blue-200 hover:bg-white/10 hover:text-white"><ArrowLeft className="size-4" aria-hidden="true" /> All projects</ButtonLink><div className="mt-10 flex flex-wrap gap-2 text-xs font-bold uppercase tracking-wider text-blue-300"><span>{project.category}</span><span aria-hidden="true">•</span><span>{project.status}</span></div><h1 className="mt-4 max-w-4xl text-5xl font-black tracking-[-.05em] sm:text-7xl">{project.name}</h1><p className="mt-5 text-lg text-slate-300">Client: {project.client}</p></Container></section>
    <Section><Container><div className="grid gap-8 lg:grid-cols-2"><article className="rounded-2xl border border-slate-200 p-6 sm:p-8"><p className="text-sm font-bold uppercase tracking-widest text-blue-700">The problem</p><h2 className="mt-4 text-2xl font-black text-slate-950">What needed to change</h2><p className="mt-4 leading-8 text-slate-600">{project.problem}</p></article><article className="rounded-2xl border border-blue-200 bg-blue-50 p-6 sm:p-8"><p className="text-sm font-bold uppercase tracking-widest text-blue-700">The solution</p><h2 className="mt-4 text-2xl font-black text-slate-950">The practical response</h2><p className="mt-4 leading-8 text-slate-600">{project.solution}</p></article></div><div className="mt-8 grid gap-8 lg:grid-cols-[.7fr_1.3fr]"><article className="rounded-2xl bg-slate-950 p-6 text-white sm:p-8"><p className="text-sm font-bold uppercase tracking-widest text-blue-300">Tools and technologies</p><ul className="mt-6 space-y-3">{project.technologies.map((tool) => <li key={tool} className="flex gap-3"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-blue-300" aria-hidden="true" />{tool}</li>)}</ul></article><article className="rounded-2xl border border-slate-200 p-6 sm:p-8"><p className="text-sm font-bold uppercase tracking-widest text-blue-700">Outcome</p><h2 className="mt-4 text-2xl font-black text-slate-950">Verified result</h2><p className="mt-4 leading-8 text-slate-600">{project.outcome}</p><p className="mt-6 text-sm font-bold text-slate-500">Project status: {project.status}</p></article></div></Container></Section>
    <Section className="border-y border-slate-200 bg-slate-50"><Container><p className="text-sm font-bold uppercase tracking-[.2em] text-blue-700">Project gallery</p><h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950">The work in context</h2><div className="mt-10 grid gap-6 md:grid-cols-2">{project.gallery.map((image) => <figure key={image.src} className="overflow-hidden rounded-2xl border border-slate-200 bg-white"><Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 768px) 100vw, 50vw" className="h-auto w-full" /><figcaption className="p-4 text-sm text-slate-600">{image.alt}</figcaption></figure>)}</div></Container></Section>
  </>;
}

