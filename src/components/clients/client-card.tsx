import { ArrowRight, BadgeCheck, MessageSquareQuote } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import type { ClientRelationship } from "@/types/clients";

export function ClientCard({ client }: { client: ClientRelationship }) {
  return <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_18px_55px_-42px_rgba(15,23,42,.45)]">
    <ImagePlaceholder title={`${client.name} approved logo`} size={client.logo.size} ratio={client.logo.ratio} location={client.logo.location} filename={client.logo.filename} alt={client.logo.alt} />
    <div className="p-6"><div className="flex items-start gap-3"><BadgeCheck className="mt-0.5 size-5 shrink-0 text-blue-700" aria-hidden="true" /><div><h2 className="text-xl font-bold text-slate-950">{client.name}</h2><p className="mt-1 text-xs font-bold uppercase tracking-wider text-blue-700">Named relationship</p></div></div><dl className="mt-6 space-y-4 text-sm"><div><dt className="font-bold text-slate-900">Project category</dt><dd className={`mt-1 ${client.projectCategory ? "text-slate-700" : "text-slate-500"}`}>{client.projectCategory || "DETAIL REQUIRED: Confirm before publication."}</dd></div><div><dt className="flex items-center gap-2 font-bold text-slate-900"><MessageSquareQuote className="size-4 text-blue-700" aria-hidden="true" /> Testimonial</dt><dd className={`mt-1 ${client.testimonial ? "border-l-2 border-blue-200 pl-3 italic text-slate-700" : "text-slate-500"}`}>{client.testimonial || "TESTIMONIAL REQUIRED: Add only with client approval."}</dd></div></dl>{client.caseStudyHref ? <ButtonLink href={client.caseStudyHref} variant="secondary" className="mt-6">View case study <ArrowRight className="size-4" aria-hidden="true" /></ButtonLink> : <p className="mt-6 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-500">CASE STUDY LINK REQUIRED: Connect after a verified project case study is published.</p>}</div>
  </article>;
}
