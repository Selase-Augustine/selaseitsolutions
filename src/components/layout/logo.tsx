import Link from "next/link";

export function Logo() {
  return <Link href="/" className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-4" aria-label="Selase I.T. Solutions home"><span className="grid size-10 place-items-center rounded-xl bg-blue-700 font-black tracking-tight text-white">SIT</span><span className="leading-tight"><span className="block font-bold text-slate-950">Selase I.T. Solutions</span><span className="block text-xs text-slate-500">Technology Made Simple.</span></span></Link>;
}
