import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import type { PublishedProject } from "@/types/projects";

export function ProjectCard({ project }: { project: PublishedProject }) {
  const cover = project.gallery[0];
  return <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_18px_55px_-40px_rgba(15,23,42,.45)]">
    {cover && <div className="relative aspect-[8/5] overflow-hidden bg-slate-100"><Image src={cover.src} alt={cover.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /></div>}
    <div className="p-6"><div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider"><span className="text-blue-700">{project.category}</span><span className="text-slate-300" aria-hidden="true">•</span><span className="text-slate-500">{project.status}</span></div><h2 className="mt-4 text-2xl font-black text-slate-950">{project.name}</h2><p className="mt-1 text-sm text-slate-500">Client: {project.client}</p><dl className="mt-6 space-y-4 text-sm"><div><dt className="font-bold text-slate-900">Problem</dt><dd className="mt-1 leading-6 text-slate-600">{project.problem}</dd></div><div><dt className="font-bold text-slate-900">Solution</dt><dd className="mt-1 leading-6 text-slate-600">{project.solution}</dd></div><div><dt className="font-bold text-slate-900">Outcome</dt><dd className="mt-1 leading-6 text-slate-600">{project.outcome}</dd></div></dl><div className="mt-5 flex flex-wrap gap-2">{project.technologies.map((tool) => <span key={tool} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{tool}</span>)}</div><ButtonLink href={`/projects/${project.slug}`} variant="secondary" className="mt-6">View case study <ArrowRight className="size-4" aria-hidden="true" /></ButtonLink></div>
  </article>;
}
