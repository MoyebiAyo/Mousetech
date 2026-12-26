import type { ReactNode } from "react";
import Link from "next/link";
import CTABanner from "@/components/CTABanner";
import PlanTable from "@/components/PlanTable";
import ButtonLink from "@/components/ui/Button";
import FaqList, { type Faq } from "@/components/ui/FaqList";
import JsonLd from "@/components/ui/JsonLd";
import PageHeader from "@/components/ui/PageHeader";
import RowList from "@/components/ui/RowList";
import SectionHeader from "@/components/ui/SectionHeader";
import type { Plan } from "@/data/pricing";
import { faqSchema, whatsapp } from "@/lib/site";

type ServiceLandingProps = {
  title: string;
  intro: string;
  back?: { href: string; label: string };
  /** Pre-filled WhatsApp message. */
  message: string;
  action: string;
  secondary?: { href: string; label: string };
  offer: { title: string; intro?: string; items: Array<{ title: string; body: string; href?: string }> };
  packages?: { title: string; intro?: string; plans: Plan[] };
  faqs?: { title?: string; items: Faq[] };
  related?: Array<{ href: string; label: string }>;
  closing?: { title: string; body?: string };
  children?: ReactNode;
};

/** Shared layout for service and city pages. */
export default function ServiceLanding({
  title,
  intro,
  back = { href: "/services", label: "All services" },
  message,
  action,
  secondary = { href: "/case-studies", label: "See case studies" },
  offer,
  packages,
  faqs,
  related,
  closing,
  children,
}: ServiceLandingProps) {
  return (
    <>
      {faqs ? <JsonLd data={faqSchema(faqs.items)} /> : null}

      <PageHeader title={title} intro={intro} back={back}>
        <ButtonLink href={whatsapp(message)}>{action}</ButtonLink>
        <ButtonLink href={secondary.href} variant="secondary">
          {secondary.label}
        </ButtonLink>
      </PageHeader>

      <section className="band">
        <div className="shell space-y-10 lg:space-y-14">
          <SectionHeader title={offer.title}>{offer.intro}</SectionHeader>
          <RowList rows={offer.items} />
        </div>
      </section>

      {children}

      {packages ? (
        <section className="band border-t border-edge">
          <div className="shell">
            <SectionHeader title={packages.title} className="mb-12">
              {packages.intro}
            </SectionHeader>
            <PlanTable plans={packages.plans} />
          </div>
        </section>
      ) : null}

      {faqs ? (
        <section className="band border-t border-edge">
          <div className="shell grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
            <div>
              <SectionHeader title={faqs.title ?? "Questions we get asked."} />
              {related?.length ? (
                <div className="mt-10">
                  <p className="font-extrabold">Related pages</p>
                  <ul className="mt-3 space-y-2">
                    {related.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className="link">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
            <FaqList faqs={faqs.items} />
          </div>
        </section>
      ) : null}

      <CTABanner title={closing?.title} body={closing?.body} message={message} />
    </>
  );
}
