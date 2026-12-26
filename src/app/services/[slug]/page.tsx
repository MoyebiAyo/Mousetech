import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CTABanner from "@/components/CTABanner";
import ButtonLink from "@/components/ui/Button";
import CheckList from "@/components/ui/CheckList";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeader from "@/components/ui/SectionHeader";
import { coreServices, getServiceBySlug } from "@/data/services";
import { whatsapp } from "@/lib/site";

type ServiceDetailPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return coreServices.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({
  params,
}: ServiceDetailPageProps): Metadata {
  const service = getServiceBySlug(params.slug);

  if (!service) {
    return {
      title: "Service Not Found",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: service.title,
    description: service.description,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | MouseTech`,
      description: service.description,
      url: `/services/${service.slug}`,
      type: "website",
    },
  };
}

export default function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const service = getServiceBySlug(params.slug);

  if (!service) {
    notFound();
  }

  const message = `Hi MouseTech! I'm interested in learning more about your ${service.title} service. Can you provide more details?`;

  return (
    <>
      <PageHeader title={service.title} intro={service.description} back={{ href: "/services", label: "All services" }}>
        <ButtonLink href={whatsapp(message)}>Chat on WhatsApp</ButtonLink>
        <ButtonLink href="/pricing" variant="secondary">
          See pricing
        </ButtonLink>
      </PageHeader>

      <section className="band">
        <div className="shell grid gap-14 lg:grid-cols-[1.7fr_1fr] lg:gap-20">
          <div>
            <p className="max-w-[60ch] text-lead text-bone">{service.fullDescription}</p>
            <h2 className="mt-14 head">What&apos;s included</h2>
            <ul className="mt-6 grid border-t-2 border-bone sm:grid-cols-2 sm:gap-x-12">
              {service.features.map((feature) => (
                <li key={feature} className="border-b border-edge py-4">
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <aside className="rounded-2xl bg-coal p-7 sm:p-9 lg:self-start">
            <h2 className="text-xl font-extrabold tracking-tight">Why it matters</h2>
            <CheckList items={service.benefits} className="mt-5" />
            <h2 className="mt-9 text-xl font-extrabold tracking-tight">Pricing</h2>
            <ul className="mt-3 text-ash">
              {service.pricing.split(" | ").map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="band border-t border-edge">
        <div className="shell">
          <SectionHeader title="How we do it" />
          <ol className="mt-9 grid gap-y-0 sm:mt-12 sm:gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {service.process.map((step, index) => (
              <li key={step.step} className="border-l-[6px] border-orange pb-8 pl-5 last:pb-0 sm:border-l-0 sm:border-t-[6px] sm:pb-0 sm:pl-0 sm:pt-5">
                <h3 className="text-xl font-extrabold tracking-tight">
                  {index + 1}. {step.title}
                </h3>
                <p className="mt-2 text-ash">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTABanner message={message} secondary={{ label: "See pricing", href: "/pricing" }} />
    </>
  );
}
