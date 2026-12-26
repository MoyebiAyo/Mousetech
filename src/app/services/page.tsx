import type { Metadata } from "next";
import CTABanner from "@/components/CTABanner";
import HowItWorks from "@/components/HowItWorks";
import ButtonLink from "@/components/ui/Button";
import PageHeader from "@/components/ui/PageHeader";
import RowList from "@/components/ui/RowList";
import SectionHeader from "@/components/ui/SectionHeader";
import { additionalServices, coreServices } from "@/data/services";
import { whatsapp } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore MouseTech services: web development, mobile apps, custom software, UI/UX, SEO, hosting, and ongoing maintenance in Nigeria.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | MouseTech",
    description:
      "Web development, mobile apps, and custom software solutions delivered end-to-end.",
    url: "/services",
    type: "website",
  },
};

const builds = [
  {
    title: "Web development",
    body: "Company sites, landing pages and custom web applications, with packages from ₦150,000.",
    href: "/services/web-development",
  },
  {
    title: "Mobile apps",
    body: "iOS and Android apps from one codebase, through to App Store and Play Store release.",
    href: "/services/mobile-apps",
  },
  {
    title: "Online stores",
    body: "E-commerce with Paystack or Flutterwave, inventory and order tracking.",
    href: "/services/ecommerce-website-nigeria",
  },
];

const message =
  "Hi Mouse Tech! I'm ready to get started with my website project. Can we discuss?";

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Services"
        intro="Everything your software needs, from one team: websites, mobile apps and custom software, plus the hosting, search and support that keep them useful."
      >
        <ButtonLink href={whatsapp(message)}>Chat on WhatsApp</ButtonLink>
        <ButtonLink href="/pricing" variant="secondary">
          See pricing
        </ButtonLink>
      </PageHeader>

      <section id="services" className="band">
        <div className="shell space-y-20 lg:space-y-28">
          <div className="space-y-10 lg:space-y-14">
            <SectionHeader title="What we build" />
            <RowList rows={builds} />
          </div>
          <div className="space-y-10 lg:space-y-14">
            <SectionHeader title="What comes with it">
              From design to maintenance, we handle it so you can focus on your business.
            </SectionHeader>
            <RowList
              rows={coreServices.map((service) => ({
                title: service.title,
                body: service.description,
                href: `/services/${service.slug}`,
              }))}
            />
          </div>
        </div>
      </section>

      <HowItWorks />

      <section className="band">
        <div className="shell">
          <div className="space-y-10 lg:space-y-14">
            <SectionHeader title="Useful extras">Add these to any project when you need them.</SectionHeader>
            <RowList rows={additionalServices.map((service) => ({ title: service.title, body: service.description }))} />
          </div>
        </div>
      </section>
      <CTABanner message={message} secondary={{ label: "See pricing", href: "/pricing" }} />
    </>
  );
}
