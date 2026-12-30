import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Compound Interest Calculator | LekhaFlow",
  description:
    "Calculate compound interest online, find a missing principal, amount, annual rate or time, and view a year-wise growth report. Free LekhaFlow utility.",
  alternates: {
    canonical: "https://lekhaflow.in/tools/compound-interest-calculator",
  },
  openGraph: {
    title: "Free Compound Interest Calculator | LekhaFlow",
    description:
      "Calculate compound interest and view year-wise growth with the free LekhaFlow calculator.",
    url: "https://lekhaflow.in/tools/compound-interest-calculator",
    siteName: "LekhaFlow",
    type: "website",
  },
};

export default function CompoundInterestLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
