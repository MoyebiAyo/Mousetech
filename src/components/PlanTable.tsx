import ButtonLink from "@/components/ui/Button";
import CheckList from "@/components/ui/CheckList";
import type { Plan } from "@/data/pricing";
import { whatsapp } from "@/lib/site";

/** Plans side by side, with the recommended one flooded orange. */
export default function PlanTable({ plans }: { plans: Plan[] }) {
  return (
    <div className="grid gap-4 lg:grid-flow-col lg:auto-cols-fr lg:items-stretch">
      {plans.map((plan) => (
        <div
          key={plan.name}
          className={`flex flex-col rounded-[28px] p-7 sm:p-9 ${plan.popular ? "on-orange bg-orange text-black lg:-my-6 lg:py-14" : "bg-coal"}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-2xl font-bold tracking-tight">{plan.name}</h3>
            {plan.popular ? (
              <span className="rounded-full bg-black px-3.5 py-1.5 text-sm font-bold leading-none text-bone">{plan.badge ?? "Most popular"}</span>
            ) : null}
          </div>
          <p className="giant mt-6 whitespace-nowrap text-[clamp(2.5rem,4.7vw,5rem)] leading-[0.85]">{plan.price.split("₦").map((part, i) => (i ? <span key={i}><span className="naira">₦</span>{part}</span> : part))}</p>
          <p className={`mt-5 lg:min-h-[3.2em] ${plan.popular ? "font-medium" : "text-ash"}`}>{plan.description}</p>
          <CheckList items={plan.features} className={`mt-7 flex-1 ${plan.popular ? "font-medium [&_svg]:text-black" : ""}`} />
          <ButtonLink href={whatsapp(plan.message)} variant={plan.popular ? "black" : "secondary"} className="mt-9 w-full">
            {plan.cta}
          </ButtonLink>
        </div>
      ))}
    </div>
  );
}
