import Link from "next/link";
import PlanTable from "@/components/PlanTable";
import SectionHeader from "@/components/ui/SectionHeader";
import { plans } from "@/data/pricing";

export default function Pricing() {
  return (
    <section id="pricing" className="band">
      <div className="shell">
        <SectionHeader title="Simple, transparent pricing." className="mb-14 lg:mb-20">
          Every plan includes design, hosting, maintenance and support, with no hidden fees.
        </SectionHeader>
        <PlanTable plans={plans} />
        <p className="mt-8">
          <Link href="/pricing" className="link">
            Compare the plans feature by feature
          </Link>
        </p>
      </div>
    </section>
  );
}
