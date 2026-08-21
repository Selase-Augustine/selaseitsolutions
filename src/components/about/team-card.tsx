import { ExternalLink } from "lucide-react";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import type { TeamMember } from "@/types/team";

export function TeamCard({ member }: { member: TeamMember }) {
  return <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_18px_50px_-36px_rgba(15,23,42,.4)]">
    <ImagePlaceholder title={`${member.role} photograph`} size={member.image.size} ratio={member.image.ratio} location={member.image.location} filename={member.image.filename} alt={member.image.alt} />
    <div className="p-6">
      {member.name ? <h3 className="text-xl font-bold text-slate-950">{member.name}</h3> : <div><p className="inline-flex rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">Name required</p><h3 className="mt-3 text-xl font-bold text-slate-950">Team member details pending</h3></div>}
      <p className="mt-1 text-sm font-bold text-blue-700">{member.role}</p>
      {member.profile ? <p className="mt-4 text-sm leading-6 text-slate-600">{member.profile}</p> : <p className="mt-4 text-sm leading-6 text-slate-500">PROFILE REQUIRED: Add a verified short profile before publishing team details.</p>}
      {member.linkedin && <a href={member.linkedin} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-700" target="_blank" rel="noreferrer"><ExternalLink className="size-4" aria-hidden="true" /> LinkedIn</a>}
    </div>
  </article>;
}

