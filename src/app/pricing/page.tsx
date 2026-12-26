import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import CTABanner from "@/components/CTABanner";
import LimitedTimeOfferBanner from "@/components/LimitedTimeOfferBanner";
import PlanTable from "@/components/PlanTable";
import FaqList from "@/components/ui/FaqList";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeader from "@/components/ui/SectionHeader";
import { comparisons, plans } from "@/data/pricing";

// Re-render hourly so dated promos switch on and off by themselves.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Website and software pricing from Mouse Technologies. Starter from ₦150,000, Growth from ₦400,000 and Enterprise from ₦1 million.",
  alternates: { canonical: "/pricing" },
};

const faqs = [
  {
    q: "What's included in the price?",
    a: "All plans include custom design, development, hosting, SSL certificate and ongoing maintenance. There are no hidden fees or surprise charges.",
  },
  {
    q: "Can I upgrade my plan later?",
    a: "Yes, at any time. We'll adjust your billing and add the extra features.",
  },
  {
    q: "How long does it take to build?",
    a: "Starter sites typically take 7–14 days. Growth plans take 2–4 weeks. Enterprise timelines vary with complexity, and we provide a detailed schedule upfront.",
  },
  {
    q: "Do you offer payment plans?",
    a: "Yes. You can pay upfront for a discount or split payments across the project timeline.",
  },
];

function CellValue({ value }: { value: string | boolean }) {
  if (typeof value === "string") return <>{value}</>;
  const Icon = value ? Check : Minus;
  return (
    <>
      <Icon aria-hidden="true" className={`h-6 w-6 ${value ? "text-orange" : "text-ash/50"}`} strokeWidth={3} />
      <span className="sr-only">{value ? "Included" : "Not included"}</span>
    </>
  );
}

export default function PricingPage() {
  return (
    <>
      <PageHeader
        title="Pricing"
        intro="Every plan includes design, hosting, maintenance and support, with no hidden fees. Maintenance can be cancelled with 30 days' notice."
      />
      <LimitedTimeOfferBanner />

      <section id="standard-plans" className="band">
        <div className="shell">
          <h2 className="sr-only">Plans</h2>
          <PlanTable plans={plans} />
        </div>
      </section>

      <section className="band border-t border-edge">
        <div className="shell">
          <SectionHeader title="Compare the plans" className="mb-10" />
          <div className="relative overflow-x-auto" tabIndex={0} role="region" aria-label="Plan comparison table">
            <table role="table" className="block w-full text-left sm:table sm:table-fixed">
              <thead role="rowgroup" className="block sm:table-header-group">
                <tr role="row" className="grid grid-cols-3 border-b-2 border-bone sm:table-row">
                  <td className="hidden w-[34%] py-4 pr-4 sm:table-cell" />
                  {plans.map((plan) => (
                    <th key={plan.name} role="columnheader" scope="col" className={`px-3 py-4 text-base font-bold sm:w-[22%] sm:px-4 sm:text-2xl ${plan.popular ? "bg-coal" : ""}`}>
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody role="rowgroup" className="block sm:table-row-group">
                {comparisons.map((row) => (
                  <tr key={row.feature} role="row" className="grid grid-cols-3 border-b border-edge sm:table-row">
                    <th role="rowheader" scope="row" className="col-span-3 px-3 pt-4 font-bold sm:px-0 sm:py-4 sm:pr-4">
                      {row.feature}
                    </th>
                    {row.values.map((value, index) => (
                      <td key={plans[index].name} role="cell" className={`px-3 pb-4 pt-2 sm:px-4 sm:pt-4 ${plans[index].popular ? "bg-coal" : ""}`}>
                        <CellValue value={value} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="band border-t border-edge">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <SectionHeader title="Pricing questions" />
          <FaqList faqs={faqs} />
        </div>
      </section>

      <CTABanner title="Not sure which plan fits?" body="Tell us about the project and we'll point you to the right one." />
    </>
  );
}
