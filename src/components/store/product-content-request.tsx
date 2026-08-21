import { ClipboardList } from "lucide-react";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import type { ProductContentRequest as ProductContentRequestType } from "@/types/products";

export function ProductContentRequest({ request }: { request: ProductContentRequestType }) {
  return <article className="rounded-2xl border border-blue-200 bg-white p-5">
    <ImagePlaceholder title={`${request.category} product photograph`} size="1200 × 1200 px" ratio="1:1" location="/public/images/store/" filename={request.filename} alt={request.alt} />
    <div className="mt-5 flex items-start gap-3"><ClipboardList className="mt-0.5 size-5 shrink-0 text-blue-700" aria-hidden="true" /><div><h3 className="font-bold text-slate-950">{request.category}</h3><p className="mt-2 text-sm leading-6 text-slate-600">Required before catalogue publication: verified product name or model, short description, price, availability and approved photograph.</p></div></div>
  </article>;
}
