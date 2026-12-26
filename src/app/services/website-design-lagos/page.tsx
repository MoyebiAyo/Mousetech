import type { Metadata } from "next";
import ServiceLanding from "@/components/ServiceLanding";

export const metadata: Metadata = {
  title: "Website Design in Lagos",
  description:
    "MouseTech designs modern, conversion-focused websites for Lagos businesses. Fast builds, strong SEO foundations, and premium UI/UX.",
  keywords: [
    "website design Lagos",
    "website designers Lagos",
    "web design company Lagos",
    "web development Lagos",
    "UI UX Lagos",
  ],
  alternates: { canonical: "/services/website-design-lagos" },
  openGraph: {
    title: "Website Design in Lagos | MouseTech",
    description: "Modern, conversion-focused website design for Lagos businesses.",
    url: "/services/website-design-lagos",
    type: "website",
  },
};

const faqs = [
  {
    q: "Do you do both design and development?",
    a: "Yes. We can handle UI/UX design + full development, plus hosting, performance, and ongoing updates so you don’t need multiple vendors.",
  },
  {
    q: "Can you design for a specific industry?",
    a: "Yes. We tailor design to your audience and goals (lead gen, e-commerce, brand trust). The layout, copy structure, and CTAs are designed for conversion.",
  },
  {
    q: "Will my website be mobile-friendly?",
    a: "Absolutely. We design mobile-first and test across common devices so your site looks premium everywhere.",
  },
  {
    q: "Can you help me rank in Lagos searches?",
    a: "Yes. We implement technical SEO, location targeting, and can manage ongoing SEO plus Google Business Profile optimization.",
  },
];

export default function WebsiteDesignLagosPage() {
  return (
    <ServiceLanding
      title="Website design in Lagos"
      intro="Clean, considered websites that Lagos businesses are proud to send customers to."
      message="Hi MouseTech! I need website design in Lagos. Please share examples/case studies and recommend the best package."
      action="Get a free quote"
      offer={{
        title: "How we design",
        items: [
          { title: "Conversion first", body: "We structure pages around decisions: clarity, trust and action." },
          { title: "Mobile first", body: "Designed for phones, where most Lagos traffic happens, then scaled up." },
          { title: "SEO foundations", body: "Metadata, performance, schema and internal linking done right." },
        ],
      }}
      faqs={{ items: faqs }}
      related={[
        { href: "/locations/lagos", label: "Web development in Lagos" },
        { href: "/services/web-development-nigeria", label: "Web development in Nigeria" },
        { href: "/pricing", label: "Pricing" },
      ]}
    />
  );
}
