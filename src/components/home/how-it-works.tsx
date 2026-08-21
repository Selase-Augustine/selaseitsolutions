import { Check, MessageCircleMore, MousePointer2, Waypoints } from "lucide-react";

const steps = [
  { icon: MousePointer2, number: "01", title: "Tell us who you are", text: "Choose the audience that best fits your situation." },
  { icon: Waypoints, number: "02", title: "Describe the challenge", text: "Follow a few clear choices—no technical language required." },
  { icon: Check, number: "03", title: "See a practical direction", text: "Get a likely solution category based on what you selected." },
  { icon: MessageCircleMore, number: "04", title: "Continue on WhatsApp", text: "Review the prepared message, then decide whether to send it." },
];

export function HowItWorks() {
  return <ol className="grid gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-4">{steps.map(({ icon: Icon, number, title, text }) => <li key={number} className="bg-white p-6 lg:p-7"><div className="flex items-center justify-between"><Icon className="size-6 text-blue-700" aria-hidden="true" /><span className="text-xs font-black tracking-widest text-slate-400">{number}</span></div><h3 className="mt-8 font-bold text-slate-950">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></li>)}</ol>;
}
