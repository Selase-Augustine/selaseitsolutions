"use client";

import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";

export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => { const dialog = dialogRef.current; if (!dialog) return; if (open && !dialog.open) dialog.showModal(); if (!open && dialog.open) dialog.close(); }, [open]);
  return <dialog ref={dialogRef} onClose={onClose} aria-labelledby={titleId} className="m-auto w-[min(92vw,36rem)] rounded-2xl p-0 shadow-2xl backdrop:bg-slate-950/50"><div className="p-6"><div className="flex items-center justify-between gap-4"><h2 id={titleId} className="text-xl font-bold text-slate-950">{title}</h2><button onClick={onClose} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100" aria-label="Close dialog"><X aria-hidden="true" /></button></div><div className="mt-4 text-slate-600">{children}</div></div></dialog>;
}
