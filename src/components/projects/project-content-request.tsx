import { ClipboardList } from "lucide-react";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import type { ProjectContentRequest as ProjectContentRequestType } from "@/types/projects";

export function ProjectContentRequest({ request }: { request: ProjectContentRequestType }) {
  return <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white"><ImagePlaceholder title={request.title} size={request.image.size} ratio={request.image.ratio} location={request.image.location} filename={request.image.filename} alt={request.image.alt} /><div className="p-6"><div className="flex items-center gap-3"><ClipboardList className="size-5 text-blue-700" aria-hidden="true" /><h3 className="font-bold text-slate-950">CONTENT REQUIRED: {request.category}</h3></div><ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">{request.detailsRequired.map((detail) => <li key={detail}>• {detail}</li>)}</ul></div></article>;
}
