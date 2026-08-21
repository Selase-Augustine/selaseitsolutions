import { Inbox, LoaderCircle } from "lucide-react";

export function LoadingState({ label = "Loading…" }: { label?: string }) {
  return <div className="flex min-h-48 items-center justify-center gap-3 text-slate-600" role="status"><LoaderCircle className="size-5 animate-spin motion-reduce:animate-none" aria-hidden="true" /><span>{label}</span></div>;
}

export function EmptyState({ title = "Nothing here yet", message = "New content will appear here when it is ready." }: { title?: string; message?: string }) {
  return <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center"><Inbox className="mx-auto size-7 text-blue-700" aria-hidden="true" /><h2 className="mt-4 text-lg font-bold text-slate-950">{title}</h2><p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">{message}</p></div>;
}
