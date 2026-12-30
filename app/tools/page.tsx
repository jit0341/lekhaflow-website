import Link from "next/link";
import { ArrowLeft, Calculator, ArrowRight, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Free Utility Software | LekhaFlow",
  description: "Explore free online utility tools from LekhaFlow, including the Compound Interest Calculator with year-wise growth report.",
  alternates: { canonical: "https://lekhaflow.in/tools" },
};

export default function FreeUtilitiesPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
          <Link href="/" className="text-xl font-black text-white">LEKHA<span className="text-teal-400">FLOW</span></Link>
          <Link href="/" className="text-sm font-semibold text-slate-300 hover:text-teal-300">Back to website</Link>
        </div>
      </header>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-400">LekhaFlow · Free Utility Software</p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-5xl">Free tools for everyday calculations</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-400">Simple, useful tools that work directly in your browser. No account required for the calculator below.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="rounded-3xl border border-teal-500/30 bg-slate-900/80 p-7 shadow-xl shadow-teal-950/20">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-500/10 text-teal-300"><Calculator size={25}/></div>
            <h2 className="mt-5 text-2xl font-bold text-white">Compound Interest Calculator</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">Calculate compound interest by entering any three of Principal, Amount, Rate and Time. View year-wise growth and export a CSV report.</p>
            <Link href="/tools/compound-interest-calculator" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-3 font-bold text-slate-950 hover:bg-teal-400">Use calculator online <ArrowRight size={17}/></Link>
          </article>
          <article className="rounded-3xl border border-slate-800 bg-slate-900/60 p-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-800 text-teal-300"><ShieldCheck size={25}/></div>
            <h2 className="mt-5 text-2xl font-bold text-white">Privacy-conscious by design</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">The compound interest calculator performs calculations in your browser. Your entered values are not sent to LekhaFlow servers.</p>
          </article>
        </div>
      </section>
      <footer className="border-t border-slate-800 py-8 text-center text-xs text-slate-500">© {new Date().getFullYear()} LekhaFlow AI Systems</footer>
    </main>
  );
}
