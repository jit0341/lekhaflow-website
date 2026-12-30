"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calculator, Download, FileSpreadsheet, Smartphone, ShieldCheck } from "lucide-react";

type Field = "principal" | "amount" | "rate" | "years";
type Row = { year: number; opening: number; interest: number; closing: number };

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(value);

function buildSchedule(principal: number, rate: number, years: number): Row[] {
  const rows: Row[] = [];
  let balance = principal;
  const wholeYears = Math.floor(years + 1e-10);
  for (let year = 1; year <= wholeYears; year++) {
    const interest = balance * rate / 100;
    const closing = balance + interest;
    rows.push({ year, opening: balance, interest, closing });
    balance = closing;
  }
  const fraction = years - wholeYears;
  if (fraction > 1e-8) {
    const interest = balance * (Math.pow(1 + rate / 100, fraction) - 1);
    rows.push({ year: wholeYears + 1, opening: balance, interest, closing: balance + interest });
  }
  return rows;
}

export default function CompoundInterestCalculatorPage() {
  const [values, setValues] = useState<Record<Field, string>>({
    principal: "", amount: "", rate: "", years: "",
  });
  const [result, setResult] = useState<{ principal: number; amount: number; rate: number; years: number; missing: Field } | null>(null);
  const [error, setError] = useState("");

  const labels: Record<Field, string> = {
    principal: "Principal (P) — प्रारंभिक राशि",
    amount: "Amount (A) — अंतिम राशि",
    rate: "Rate (R) — वार्षिक ब्याज दर (%)",
    years: "Time (T) — समय (वर्ष)",
  };
  const fields: Field[] = ["principal", "amount", "rate", "years"];

  function calculate() {
    setError("");
    setResult(null);
    const entered = fields.filter((field) => values[field].trim() !== "");
    if (entered.length !== 3) {
      setError("कृपया P, A, R और T में से ठीक 3 मान भरें।");
      return;
    }
    const n = Object.fromEntries(entered.map((field) => [field, Number(values[field])])) as Partial<Record<Field, number>>;
    if (entered.some((field) => !Number.isFinite(n[field]) || (n[field] as number) < 0)) {
      setError("कृपया सभी भरे हुए मान शून्य या उससे अधिक सही संख्याओं में दर्ज करें।");
      return;
    }
    const missing = fields.find((field) => !entered.includes(field)) as Field;
    let p = n.principal, a = n.amount, r = n.rate, t = n.years;
    if (missing === "amount") {
      if (!(p! > 0) || r! < 0 || t! < 0) return setError("Principal शून्य से अधिक होना चाहिए।");
      a = p! * Math.pow(1 + r! / 100, t!);
    } else if (missing === "principal") {
      if (!(a! > 0) || r! < 0 || t! < 0) return setError("Amount शून्य से अधिक होना चाहिए।");
      p = a! / Math.pow(1 + r! / 100, t!);
    } else if (missing === "rate") {
      if (!(p! > 0) || !(a! > 0) || t! <= 0 || a! < p!) return setError("Rate निकालने के लिए P और A सकारात्मक हों, T शून्य से अधिक हो और A, P से कम न हो।");
      r = (Math.pow(a! / p!, 1 / t!) - 1) * 100;
    } else {
      if (!(p! > 0) || !(a! > 0) || a! < p! || r! <= 0) return setError("Time निकालने के लिए P और A सकारात्मक हों, A कम-से-कम P हो और Rate शून्य से अधिक हो।");
      t = Math.log(a! / p!) / Math.log(1 + r! / 100);
    }
    if (![p, a, r, t].every((v) => v !== undefined && Number.isFinite(v)) || p! <= 0 || a! < p! || r! < 0 || t! < 0) {
      setError("दिए गए मानों से वैध परिणाम नहीं निकाला जा सका। कृपया मान जाँचें।");
      return;
    }
    setResult({ principal: p!, amount: a!, rate: r!, years: t!, missing });
  }

  const schedule = useMemo(
    () => result ? buildSchedule(result.principal, result.rate, result.years) : [],
    [result]
  );

  function downloadCsv() {
    if (!result) return;
    const lines = [
      ["Year", "Opening Amount", "Interest", "Closing Amount"].join(","),
      ...schedule.map((row) => [row.year, row.opening.toFixed(2), row.interest.toFixed(2), row.closing.toFixed(2)].join(",")),
    ];
    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "LekhaFlow-Compound-Interest-Yearly-Report.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  function reset() {
    setValues({ principal: "", amount: "", rate: "", years: "" });
    setResult(null);
    setError("");
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-950/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
          <Link href="/" className="text-xl font-black tracking-tight text-white">LEKHA<span className="text-teal-400">FLOW</span></Link>
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-teal-300"><ArrowLeft size={16}/> Back to website</Link>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 pb-16 pt-12">
        <div className="mb-8 max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-300"><Calculator size={14}/> Free Utility Software</div>
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl">Compound Interest Calculator</h1>
          <p className="mt-4 text-base leading-7 text-slate-400">Calculate compound interest, find the missing value, and view the year-wise growth of your investment. Free, fast and works directly in your browser.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
          <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5 sm:p-8">
            <h2 className="text-xl font-bold text-white">Enter any 3 values</h2>
            <p className="mb-6 mt-2 text-sm text-slate-400">P, A, R और T में से कोई भी तीन मान भरें। खाली मान अपने-आप निकलेगा। Compounding: Annual.</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {fields.map((field) => (
                <label key={field} className="block text-sm font-semibold text-slate-300">
                  {labels[field]}
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={values[field]}
                    onChange={(event) => { setValues((current) => ({ ...current, [field]: event.target.value })); setResult(null); setError(""); }}
                    placeholder="Enter value"
                    className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-base text-white outline-none transition focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20"
                  />
                </label>
              ))}
            </div>
            {error && <p role="alert" className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={calculate} className="rounded-xl bg-teal-500 px-6 py-3 font-bold text-slate-950 transition hover:bg-teal-400">Calculate</button>
              <button onClick={reset} className="rounded-xl border border-slate-700 px-6 py-3 font-semibold text-slate-300 hover:bg-slate-800">Reset</button>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5 sm:p-8">
            <h2 className="text-xl font-bold text-white">Calculation result</h2>
            {result ? (
              <>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-slate-950 p-4"><div className="text-xs text-slate-500">Principal</div><div className="mt-1 break-words text-lg font-bold text-white">{money(result.principal)}</div></div>
                  <div className="rounded-2xl bg-slate-950 p-4"><div className="text-xs text-slate-500">Final Amount</div><div className="mt-1 break-words text-lg font-bold text-teal-300">{money(result.amount)}</div></div>
                  <div className="rounded-2xl bg-slate-950 p-4"><div className="text-xs text-slate-500">Annual Rate</div><div className="mt-1 text-lg font-bold text-white">{result.rate.toFixed(4)}%</div></div>
                  <div className="rounded-2xl bg-slate-950 p-4"><div className="text-xs text-slate-500">Time</div><div className="mt-1 text-lg font-bold text-white">{result.years.toFixed(4)} years</div></div>
                </div>
                <div className="mt-4 rounded-2xl border border-teal-500/30 bg-teal-500/10 p-5">
                  <div className="text-sm font-semibold text-teal-200">Compound Interest (CI)</div>
                  <div className="mt-1 text-3xl font-black text-white">{money(result.amount - result.principal)}</div>
                  <p className="mt-2 text-xs text-teal-100/70">Calculated value: {labels[result.missing].split(" — ")[0]}</p>
                </div>
              </>
            ) : <div className="mt-5 flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700 text-center"><Calculator size={34} className="text-slate-600"/><p className="mt-3 font-semibold text-slate-300">Your result will appear here</p><p className="mt-1 text-sm text-slate-500">Enter any three values to calculate.</p></div>}
          </section>
        </div>

        {result && <section className="mt-6 rounded-3xl border border-slate-800 bg-slate-900/70 p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div><h2 className="text-xl font-bold text-white">Year-wise Amount Growth</h2><p className="mt-1 text-sm text-slate-400">Opening amount, interest earned and closing amount for each year.</p></div>
            <button onClick={downloadCsv} className="inline-flex items-center gap-2 rounded-xl border border-teal-500/40 px-4 py-2.5 text-sm font-bold text-teal-300 hover:bg-teal-500/10"><FileSpreadsheet size={17}/> Download CSV</button>
          </div>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[620px] border-collapse text-left text-sm">
              <thead><tr className="border-b border-slate-700 text-xs uppercase tracking-wide text-slate-400"><th className="p-3">Year</th><th className="p-3 text-right">Opening Amount</th><th className="p-3 text-right">Interest</th><th className="p-3 text-right">Closing Amount</th></tr></thead>
              <tbody>{schedule.map((row) => <tr key={row.year} className="border-b border-slate-800/80 text-slate-300"><td className="p-3 font-semibold text-white">{row.year}</td><td className="p-3 text-right tabular-nums">{money(row.opening)}</td><td className="p-3 text-right tabular-nums text-teal-300">{money(row.interest)}</td><td className="p-3 text-right tabular-nums font-semibold text-white">{money(row.closing)}</td></tr>)}</tbody>
            </table>
          </div>
        </section>}

        <section className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
            <div className="flex items-center gap-3"><Smartphone className="text-teal-400"/><h2 className="font-bold text-white">Use it on your Android phone</h2></div>
            <p className="mt-3 text-sm leading-6 text-slate-400">Prefer the mobile app? Download the LekhaFlow Android APK and install it on your device. The app works offline after installation.</p>
            <a href="/downloads/lekhaflow-compound-interest-v1.1.apk" download className="mt-4 inline-flex items-center gap-2 rounded-xl bg-teal-500 px-4 py-3 text-sm font-bold text-slate-950 hover:bg-teal-400"><Download size={17}/> Download Android APK</a>
            <p className="mt-2 text-xs text-amber-300">APK file will be enabled once the signed release file is uploaded to this website.</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
            <div className="flex items-center gap-3"><ShieldCheck className="text-teal-400"/><h2 className="font-bold text-white">Privacy & calculation</h2></div>
            <p className="mt-3 text-sm leading-6 text-slate-400">Calculations run locally in your browser. No account is required and the values entered here are not sent to LekhaFlow servers.</p>
            <p className="mt-2 text-xs text-slate-500">For educational and estimation purposes. Annual compounding is assumed.</p>
          </div>
        </section>
      </section>
      <footer className="border-t border-slate-800 py-8 text-center text-xs text-slate-500">© {new Date().getFullYear()} LekhaFlow AI Systems · Free Utility Software</footer>
    </main>
  );
}
