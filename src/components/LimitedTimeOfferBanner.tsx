import ButtonLink from "@/components/ui/Button";
import CheckList from "@/components/ui/CheckList";
import { isPromoActive, promo } from "@/data/pricing";
import { whatsapp } from "@/lib/site";

/** Promo block for the pricing page. Renders nothing outside the dates in data/pricing.ts. */
export default function LimitedTimeOfferBanner() {
  if (!isPromoActive()) return null;

  return (
    <section className="on-orange bg-orange text-black">
      <div className="shell grid gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div>
          <h2 className="head">A website for {promo.price}</h2>
          <p className="mt-4 text-lead font-medium">
            Available {promo.windowLabel}. {promo.excludes}
          </p>
          <ButtonLink href={whatsapp(promo.message)} variant="black" className="mt-8">
            Claim the offer on WhatsApp
          </ButtonLink>
        </div>
        <CheckList items={promo.includes} className="text-lg font-medium [&_svg]:text-black" />
      </div>
    </section>
  );
}
