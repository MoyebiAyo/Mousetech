import type { Metadata } from "next";
import ServiceLanding from "@/components/ServiceLanding";

export const metadata: Metadata = {
  title: "Web Development in Nigeria",
  description:
    "MouseTech builds fast, SEO-ready, conversion-focused websites for Nigerian businesses. Landing pages, company sites, e-commerce, and custom web apps.",
  keywords: [
    "web development Nigeria",
    "website design Nigeria",
    "website developers Nigeria",
    "software company Nigeria",
    "ecommerce website Nigeria",
  ],
  alternates: { canonical: "/services/web-development-nigeria" },
  openGraph: {
    title: "Web Development in Nigeria | MouseTech",
    description:
      "Fast, SEO-ready, conversion-focused websites for Nigerian businesses.",
    url: "/services/web-development-nigeria",
    type: "website",
  },
};

const faqs = [
  {
    q: "How much does a website cost in Nigeria?",
    a: "It depends on scope. We offer transparent packages and can recommend the best option after a short discovery chat.",
  },
  {
    q: "How long does it take to build a website?",
    a: "Typical timelines range from 3–5 business days for a small landing site to 2–6 weeks for larger websites. We agree on timeline upfront before we start.",
  },
  {
    q: "Do you handle SEO?",
    a: "Yes. Every build includes technical SEO basics (metadata, performance, sitemap/schema) and we offer ongoing SEO management for competitive industries.",
  },
  {
    q: "Can you redesign an existing website?",
    a: "Yes. We can rebuild your site for better speed, trust, and conversion while preserving the important content.",
  },
];

export default function WebDevelopmentNigeriaPage() {
  return (
    <ServiceLanding
      title="Web development in Nigeria"
      intro="Fast, SEO-ready websites that turn visitors into enquiries, for Nigerian businesses in every industry."
      message="Hi MouseTech! I need web development in Nigeria. Please recommend the best package for my business and share next steps."
      action="Get a free quote"
      offer={{
        title: "What we can build",
        items: [
          { title: "Landing pages", body: "Simple, fast pages optimised for conversion and WhatsApp enquiries." },
          { title: "Business websites", body: "Professional company sites that build trust and rank for your services." },
          { title: "E-commerce", body: "Sell online with payments, inventory and a clear checkout.", href: "/services/ecommerce-website-nigeria" },
          { title: "Custom web apps", body: "Dashboards, portals and internal systems built around how you work." },
        ],
      }}
      faqs={{ items: faqs }}
      related={[
        { href: "/pricing", label: "Pricing" },
        { href: "/locations", label: "Where we work" },
        { href: "/services/seo-nigeria", label: "SEO in Nigeria" },
      ]}
    />
  );
}
