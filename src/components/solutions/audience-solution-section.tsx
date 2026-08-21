import { ArrowRight, CheckCircle2, type LucideIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import type { Audience } from "@/types/solutions";

const audiencePlural = { business: "businesses", individual: "individuals", church: "churches", ngo: "NGOs" } as const;

export function AudienceSolutionSection({ audience, icon: Icon, eyebrow, note }: { audience: Audience; icon: LucideIcon; eyebrow: string; note?: string }) {
  return <section id={audience.id} className="scroll-mt-24 border-t border-slate-200 py-16 sm:py-20" aria-labelledby={`${audience.id}-heading`}>
    <div className="grid gap-10 lg:grid-cols-[.72fr_1.28fr]">
      <div className="lg:sticky lg:top-28 lg:self-start"><div className="grid size-12 place-items-center rounded-2xl bg-blue-100 text-blue-700"><Icon className="size-6" aria-hidden="true" /></div><p className="mt-6 text-sm font-bold uppercase tracking-[.18em] text-blue-700">{eyebrow}</p><h2 id={`${audience.id}-heading`} className="mt-3 text-4xl font-black tracking-[-.04em] text-slate-950">Solutions for {audiencePlural[audience.id]}</h2><p className="mt-5 leading-7 text-slate-600">{audience.description}</p>{audience.examples && <p className="mt-3 text-sm leading-6 text-slate-500">Includes {audience.examples.toLowerCase()}.</p>}{note && <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-900">{note}</div>}<ButtonLink href="/#solution-finder" className="mt-7">Tell Us Your Challenge <ArrowRight className="size-4" aria-hidden="true" /></ButtonLink></div>
      <div className="space-y-5">{audience.goals.map((goal) => <article key={goal.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_16px_45px_-38px_rgba(15,23,42,.45)] sm:p-7"><h3 className="text-xl font-bold text-slate-950">{goal.label}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{goal.description}</p><ul className="mt-6 grid gap-3">{goal.challenges.map((challenge) => <li key={challenge.id} className="rounded-xl bg-slate-50 p-4"><div className="flex gap-3"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-blue-700" aria-hidden="true" /><div><p className="font-semibold text-slate-900">{challenge.label}</p><p className="mt-1 text-sm text-slate-600"><span className="font-bold text-blue-700">Possible solution:</span> {challenge.solution}</p></div></div></li>)}</ul></article>)}</div>
    </div>
  </section>;
}

