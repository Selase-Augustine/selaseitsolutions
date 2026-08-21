"use client";

import { ArrowLeft, ArrowRight, BriefcaseBusiness, Building2, Church, CircleUserRound, RotateCcw, Send } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/form-field";
import { audiences } from "@/data/solutions";
import { buildEnquiryMessage, buildWhatsAppUrl, validateEnquiry, type EnquiryErrors } from "./enquiry";

const businessTypes = ["Startup", "SME", "Entrepreneur", "Artisan", "Organisation", "Other"];
const audienceIcons = { business: BriefcaseBusiness, individual: CircleUserRound, church: Church, ngo: Building2 };

function track(eventName: string, detail?: Record<string, string>) {
  window.dispatchEvent(new CustomEvent("selase:analytics", { detail: { event: eventName, ...detail } }));
}

export function SolutionFinder({ whatsappNumber }: { whatsappNumber: string }) {
  const [step, setStep] = useState(1);
  const [audienceId, setAudienceId] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [goalId, setGoalId] = useState("");
  const [challengeId, setChallengeId] = useState("");
  const [details, setDetails] = useState("");
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [errors, setErrors] = useState<EnquiryErrors>({});

  const audience = audiences.find((item) => item.id === audienceId);
  const goal = audience?.goals.find((item) => item.id === goalId);
  const challenge = goal?.challenges.find((item) => item.id === challengeId);

  const chooseAudience = (id: string) => {
    setAudienceId(id);
    setBusinessType("");
    setGoalId("");
    setChallengeId("");
    setStep(2);
    track("audience_selected", { audience: id });
  };

  const chooseGoal = (id: string) => {
    setGoalId(id);
    setChallengeId("");
    setStep(3);
    track("solution_selected", { goal: id });
  };

  const chooseChallenge = (id: string) => {
    setChallengeId(id);
    setStep(4);
  };

  const reset = () => {
    setStep(1);
    setAudienceId("");
    setBusinessType("");
    setGoalId("");
    setChallengeId("");
    setDetails("");
    setName("");
    setWhatsapp("");
    setErrors({});
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!audience || !goal || !challenge) return;
    const enquiry = { audience: audience.label, businessType: businessType || undefined, goal: goal.label, problem: challenge.label, solution: challenge.solution, details, name, whatsapp };
    const nextErrors = validateEnquiry(enquiry, whatsappNumber);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    track("whatsapp_clicked", { audience: audience.id, goal: goal.id, solution: challenge.solution });
    window.open(buildWhatsAppUrl(whatsappNumber, buildEnquiryMessage(enquiry)), "_blank", "noopener,noreferrer");
  };

  return <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_28px_90px_-48px_rgba(15,23,42,.4)]">
    <div className="flex flex-col gap-5 border-b border-slate-200 bg-slate-50 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <div><p className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">Solution finder</p><p className="mt-1 text-sm text-slate-600">Step {step} of 4 · No account required</p></div>
      <ol className="flex gap-2" aria-label="Solution finder progress">{[1, 2, 3, 4].map((item) => <li key={item} className={`h-2 w-10 rounded-full ${item <= step ? "bg-blue-700" : "bg-slate-200"}`}><span className="sr-only">Step {item}{item === step ? ", current" : ""}</span></li>)}</ol>
    </div>

    <form onSubmit={submit} className="p-5 sm:p-8 lg:p-10">
      {step === 1 && <fieldset><legend className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">Who are you?</legend><p className="mt-3 max-w-2xl text-slate-600">Choose the option that best describes you. This helps us show relevant technology challenges.</p><div className="mt-7 grid gap-4 sm:grid-cols-2">{audiences.map((item) => { const Icon = audienceIcons[item.id]; return <button key={item.id} type="button" onClick={() => chooseAudience(item.id)} className="group rounded-2xl border border-slate-200 p-5 text-left transition hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50 focus-visible:ring-2 focus-visible:ring-blue-700"><Icon className="size-7 text-blue-700" aria-hidden="true" /><span className="mt-5 block text-lg font-bold text-slate-950">{item.label}</span><span className="mt-2 block text-sm leading-6 text-slate-600">{item.description}</span>{item.examples && <span className="mt-3 block text-xs leading-5 text-slate-500">Includes {item.examples.toLowerCase()}</span>}<span className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-blue-700">Choose {item.label.toLowerCase()} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span></button>; })}</div></fieldset>}

      {step === 2 && audience && <fieldset><legend className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">What are you trying to achieve?</legend><p className="mt-3 text-slate-600">Showing practical starting points for: <strong className="text-slate-900">{audience.label}</strong></p>{audience.id === "business" && <div className="mt-7"><label htmlFor="business-type" className="text-sm font-bold text-slate-800">Business type <span className="font-normal text-slate-500">(optional)</span></label><select id="business-type" value={businessType} onChange={(event) => setBusinessType(event.target.value)} className="mt-2 block min-h-12 w-full max-w-md rounded-xl border border-slate-300 bg-white px-4 outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100"><option value="">Select a business type</option>{businessTypes.map((item) => <option key={item}>{item}</option>)}</select></div>}<div className="mt-7 grid gap-4 md:grid-cols-2">{audience.goals.map((item) => <button key={item.id} type="button" onClick={() => chooseGoal(item.id)} className="rounded-2xl border border-slate-200 p-5 text-left hover:border-blue-300 hover:bg-blue-50 focus-visible:ring-2 focus-visible:ring-blue-700"><span className="block text-lg font-bold text-slate-950">{item.label}</span><span className="mt-2 block text-sm leading-6 text-slate-600">{item.description}</span></button>)}</div></fieldset>}

      {step === 3 && goal && <fieldset><legend className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">What problem are you experiencing?</legend><p className="mt-3 text-slate-600">Choose the closest match. You can explain the details next.</p><div className="mt-7 grid gap-3">{goal.challenges.map((item) => <button key={item.id} type="button" onClick={() => chooseChallenge(item.id)} className="flex min-h-16 items-center justify-between gap-4 rounded-2xl border border-slate-200 px-5 py-4 text-left hover:border-blue-300 hover:bg-blue-50 focus-visible:ring-2 focus-visible:ring-blue-700"><span className="font-semibold text-slate-900">{item.label}</span><ArrowRight className="size-5 shrink-0 text-blue-700" aria-hidden="true" /></button>)}</div></fieldset>}

      {step === 4 && audience && goal && challenge && <fieldset><legend className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">Tell us a little more</legend><p className="mt-3 text-slate-600">We’ll prepare a WhatsApp message you can review before sending.</p><div className="mt-7 rounded-2xl border border-blue-200 bg-blue-50 p-5"><p className="text-xs font-bold uppercase tracking-widest text-blue-700">Possible solution</p><p className="mt-2 text-lg font-bold text-blue-950">{challenge.solution}</p><p className="mt-1 text-sm text-blue-800">Based on “{challenge.label}”. We’ll confirm the right approach after understanding your situation.</p></div><div className="mt-7 grid gap-6"><Textarea id="details" label="Optional details" hint="Do not include passwords or other sensitive information." value={details} onChange={(event) => setDetails(event.target.value)} maxLength={1000} placeholder="Describe what is happening or what you would like to build…" /><div className="grid gap-6 md:grid-cols-2"><label htmlFor="finder-name" className="block text-sm font-semibold text-slate-800">Your name<input id="finder-name" value={name} onChange={(event) => { setName(event.target.value); setErrors((current) => ({ ...current, name: undefined })); }} className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100" autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "finder-name-error" : undefined} required />{errors.name && <span id="finder-name-error" className="mt-2 block text-sm text-red-700">{errors.name}</span>}</label><label htmlFor="finder-whatsapp" className="block text-sm font-semibold text-slate-800">Your WhatsApp number<input id="finder-whatsapp" value={whatsapp} onChange={(event) => { setWhatsapp(event.target.value); setErrors((current) => ({ ...current, whatsapp: undefined })); }} className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100" inputMode="tel" autoComplete="tel" placeholder="e.g. +233…" aria-invalid={Boolean(errors.whatsapp)} aria-describedby={errors.whatsapp ? "finder-whatsapp-error" : undefined} required />{errors.whatsapp && <span id="finder-whatsapp-error" className="mt-2 block text-sm text-red-700">{errors.whatsapp}</span>}</label></div>{errors.configuration && <p className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900" role="alert">{errors.configuration}</p>}<label className="flex gap-3 text-sm leading-6 text-slate-600"><input type="checkbox" required className="mt-1 size-4 accent-blue-700" /><span>I understand this opens WhatsApp and that no enquiry data is stored on this website.</span></label><Button type="submit" className="w-full sm:w-auto"><Send className="size-4" aria-hidden="true" /> Review in WhatsApp</Button></div></fieldset>}

      {step > 1 && <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6"><button type="button" onClick={() => setStep((current) => Math.max(1, current - 1))} className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-bold text-slate-700 hover:bg-slate-100"><ArrowLeft className="size-4" aria-hidden="true" /> Back</button><button type="button" onClick={reset} className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-bold text-slate-500 hover:bg-slate-100"><RotateCcw className="size-4" aria-hidden="true" /> Start over</button></div>}
    </form>
  </div>;
}



