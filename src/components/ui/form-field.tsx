import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

type FieldBase = { label: string; hint?: string; error?: string; id: string };
const inputClass = "mt-2 min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100 aria-[invalid=true]:border-red-600 aria-[invalid=true]:ring-red-100";

export function Input({ label, hint, error, id, ...props }: FieldBase & InputHTMLAttributes<HTMLInputElement>) {
  const messageId = `${id}-message`;
  return <label htmlFor={id} className="block text-sm font-semibold text-slate-800">{label}<input id={id} className={inputClass} aria-invalid={Boolean(error)} aria-describedby={(hint || error) ? messageId : undefined} {...props} />{(hint || error) && <span id={messageId} className={`mt-2 block text-sm ${error ? "text-red-700" : "text-slate-500"}`}>{error || hint}</span>}</label>;
}

export function Textarea({ label, hint, error, id, ...props }: FieldBase & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const messageId = `${id}-message`;
  return <label htmlFor={id} className="block text-sm font-semibold text-slate-800">{label}<textarea id={id} className={`${inputClass} min-h-32 resize-y`} aria-invalid={Boolean(error)} aria-describedby={(hint || error) ? messageId : undefined} {...props} />{(hint || error) && <span id={messageId} className={`mt-2 block text-sm ${error ? "text-red-700" : "text-slate-500"}`}>{error || hint}</span>}</label>;
}
