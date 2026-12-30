import type { Metadata } from "next";
import CompoundInterestCalculatorClient from "./calculator-client";

const pageUrl = "https://lekhaflow.in/tools/compound-interest-calculator";
const pageTitle = "Free Compound Interest Calculator Online – Calculate CI & Find Missing Values";
const pageDescription =
  "Use this free online compound interest calculator to calculate your final amount or find the missing principal, annual interest rate or time. See year-wise growth and export your results.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "compound interest calculator",
    "compound interest calculator online",
    "free compound interest calculator",
    "compound interest calculator India",
    "compound interest formula calculator",
    "calculate compound interest",
    "compound interest principal rate time calculator",
  ],
  alternates: {
    canonical: "/tools/compound-interest-calculator",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: pageUrl,
    siteName: "LekhaFlow",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: pageTitle,
    description: pageDescription,
  },
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "LekhaFlow Compound Interest Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Web",
  isAccessibleForFree: true,
  url: pageUrl,
  description: pageDescription,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
  },
  featureList: [
    "Calculate compound interest and final amount",
    "Find the missing principal, annual interest rate, or time",
    "View a year-wise growth schedule",
    "Export the year-wise schedule as CSV",
  ],
};

export default function CompoundInterestCalculatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <CompoundInterestCalculatorClient />
      <section className="bg-slate-950 px-4 pb-16 text-slate-200">
        <div className="mx-auto max-w-6xl border-t border-slate-800 pt-10">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-black text-white">
              Free Online Compound Interest Calculator
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              Use the LekhaFlow compound interest calculator to estimate how money can grow over time.
              Enter any three of the four values—principal, final amount, annual interest rate and time—and
              the calculator works out the missing value. You can also review the year-wise balance and
              interest earned, then export the schedule as a CSV file.
            </p>

            <h2 className="mt-8 text-xl font-bold text-white">Compound Interest Formula</h2>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              For annual compounding, the final amount is calculated using the principal multiplied by
              one plus the annual rate (expressed as a decimal), raised to the number of years.
              In symbols: <strong className="text-white">A = P × (1 + r/100)<sup>t</sup></strong>,
              where P is the starting principal, r is the annual interest rate in percent, and t is time in years.
              Compound interest is the final amount minus the original principal.
            </p>

            <h2 className="mt-8 text-xl font-bold text-white">How to Use This Calculator</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7 text-slate-300">
              <li>Enter any three values: principal, final amount, annual rate or time.</li>
              <li>Leave the value you want to find empty.</li>
              <li>Select Calculate to see the missing value and the compound interest result.</li>
              <li>Review the year-wise growth table and download it as a CSV report when needed.</li>
            </ol>

            <h2 className="mt-8 text-xl font-bold text-white">Frequently Asked Questions</h2>
            <div className="mt-4 space-y-5 text-sm leading-7">
              <div>
                <h3 className="font-bold text-white">What is compound interest?</h3>
                <p className="text-slate-300">Compound interest is interest calculated on the original principal and on interest accumulated in earlier periods. This means the balance can grow faster over time than with simple interest.</p>
              </div>
              <div>
                <h3 className="font-bold text-white">Can I calculate the interest rate or time if it is unknown?</h3>
                <p className="text-slate-300">Yes. Enter the other three known values and leave the annual rate or time field empty. The calculator will solve for that missing value.</p>
              </div>
              <div>
                <h3 className="font-bold text-white">Does this calculator use monthly or quarterly compounding?</h3>
                <p className="text-slate-300">This version uses annual compounding. The result is an estimate based on annual compounding, so compare the setting with the terms of your savings or investment product.</p>
              </div>
              <div>
                <h3 className="font-bold text-white">Is the online compound interest calculator free?</h3>
                <p className="text-slate-300">Yes. The calculator is free to use in your browser. Calculations run locally in your browser; no account is required.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
