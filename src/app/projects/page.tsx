import type { Metadata } from "next";
import { ArrowRight, BadgeCheck, CodeXml, Cuboid, FolderKanban } from "lucide-react";
import { Container, Section } from "@/components/layout/container";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectContentRequest } from "@/components/projects/project-content-request";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/status";
import { projectContentRequests, projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Verified Selase I.T. Solutions project case studies will be published here as approved details and media become available.",
  alternates: { canonical: "/projects" },
  robots: { index: false, follow: true },
};

const caseStudyFields = ["Project and client", "Problem and solution", "Technologies or tools", "Verified gallery", "Outcome and status"];

export default function ProjectsPage() {
  return <>
    <section className="border-b border-slate-200 bg-slate-950 py-20 text-white sm:py-28"><Container><p className="text-sm font-bold uppercase tracking-[.2em] text-blue-300">Real work. Verified context.</p><h1 className="mt-5 max-w-4xl text-5xl font-black tracking-[-.05em] text-balance sm:text-7xl">Projects shaped around real problems.</h1><p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">This space is prepared for completed and active Selase I.T. Solutions work. Case studies will appear only after their project details, outcomes and media have been verified.</p></Container></section>

    <Section className="bg-slate-50"><Container><div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center"><div><FolderKanban className="size-9 text-blue-700" aria-hidden="true" /><p className="mt-6 text-sm font-bold uppercase tracking-[.2em] text-blue-700">Case study standard</p><h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950">Evidence before claims.</h2><p className="mt-4 leading-7 text-slate-600">Every published project must explain the situation clearly and avoid invented statistics or outcomes.</p></div><ul className="grid gap-3 sm:grid-cols-2">{caseStudyFields.map((field) => <li key={field} className="flex min-h-16 items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 font-semibold text-slate-800"><BadgeCheck className="size-5 shrink-0 text-blue-700" aria-hidden="true" />{field}</li>)}</ul></div></Container></Section>

    <Section><Container><div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-sm font-bold uppercase tracking-[.2em] text-blue-700">Project case studies</p><h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950">Verified work will appear here</h2></div><span className="w-fit rounded-full bg-amber-100 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-900">Content verification pending</span></div>{projects.length > 0 ? <div className="mt-10 grid gap-6 lg:grid-cols-2">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div> : <div className="mt-10"><EmptyState title="No verified case studies published yet" message="Project names, clients, problems, solutions, tools, outcomes and galleries are being gathered for approval. Nothing unverified will be presented as completed work." /></div>}</Container></Section>

    <Section className="border-y border-slate-200 bg-blue-50"><Container><div className="max-w-3xl"><p className="text-sm font-bold uppercase tracking-[.2em] text-blue-700">Initial content needed</p><h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950">Three preferred featured case studies</h2><p className="mt-5 text-lg leading-8 text-slate-600">The following are content requests, not published projects. They identify what must be supplied before these categories can demonstrate real work.</p></div><div className="mt-10 grid gap-6 lg:grid-cols-3">{projectContentRequests.map((request) => <ProjectContentRequest key={request.id} request={request} />)}</div></Container></Section>

    <Section><Container><div className="grid gap-5 md:grid-cols-2"><div className="rounded-2xl border border-slate-200 p-6"><Cuboid className="size-7 text-blue-700" aria-hidden="true" /><h2 className="mt-5 text-xl font-bold text-slate-950">Project categories prepared</h2><p className="mt-3 leading-7 text-slate-600">CAD / 3D drawings, websites, graphics, signage, repairs, software development and church management software.</p></div><div className="rounded-2xl border border-blue-200 bg-blue-50 p-6"><CodeXml className="size-7 text-blue-700" aria-hidden="true" /><h2 className="mt-5 text-xl font-bold text-slate-950">Development note</h2><p className="mt-3 leading-7 text-slate-600">Selase I.T. Solutions is developing a Catholic church management platform. A case study will be published only when its approved project details and current status are available.</p></div></div><div className="mt-12 rounded-3xl bg-blue-700 px-6 py-12 text-center text-white"><h2 className="mx-auto max-w-3xl text-3xl font-black tracking-tight sm:text-4xl">Have a challenge that could become the next practical solution?</h2><ButtonLink href="/#solution-finder" className="mt-7 bg-white text-blue-800 hover:bg-blue-50">Tell Us Your Challenge <ArrowRight className="size-4" aria-hidden="true" /></ButtonLink></div></Container></Section>
  </>;
}
