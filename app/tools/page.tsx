import Link from "next/link";
import { ArrowRight, Calculator, Smartphone } from "lucide-react";

const utilities = [
  {
    name: "LekhaFlow Compound Interest Calculator",
    description: "Calculate compound interest, find a missing value and review year-wise growth online. Also available as an Android app.",
    href: "/tools/compound-interest-calculator",
    icon: Calculator,
    tag: "Web + Android",
  },
];

export default function UtilitiesPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 pb-20 pt-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs font-black uppercase tracking-[0.24em] text-teal-700">LekhaFlow · Independent Utilities</p>
          <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">Utility Software</h1>
          <p className="mt-4 text-base leading-7 text-slate-600">Standalone tools designed to make everyday calculations and work simpler. These utilities are separate from LekhaFlow desktop editions.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {utilities.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-teal-300 hover:shadow-lg sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700"><Icon size={28}/></div>
                  <span className="rounded-full bg-teal-50 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-teal-800">{item.tag}</span>
                </div>
                <h2 className="mt-6 text-xl font-black text-slate-950 group-hover:text-teal-700">{item.name}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
                <div className="mt-6 flex items-center gap-2 text-sm font-black text-teal-700">Open utility <ArrowRight size={16} className="transition group-hover:translate-x-1"/></div>
              </Link>
            );
          })}
        </div>
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
          <div className="flex items-center gap-2 font-bold text-slate-900"><Smartphone size={17} className="text-teal-700"/> Need the Android app?</div>
          <p className="mt-2 leading-6">Open the calculator and use its Android download link, or visit the <Link className="font-bold text-teal-700 underline underline-offset-4" href="/downloads#utility-software">Utility Software section in Download Center</Link>.</p>
        </div>
      </div>
    </main>
  );
}
