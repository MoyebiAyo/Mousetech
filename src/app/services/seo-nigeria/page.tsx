import type { Metadata } from "next";
import ServiceLanding from "@/components/ServiceLanding";

export const metadata: Metadata = {
  title: "SEO in Nigeria",
  description:
    "Technical SEO + on-page optimization for Nigerian businesses. Fast sites, clean metadata, schema, and content that ranks.",
  keywords: ["SEO Nigeria", "technical SEO Nigeria", "local SEO Nigeria", "SEO agency Nigeria", "SEO services Nigeria"],
  alternates: { canonical: "/services/seo-nigeria" },
  openGraph: {
    title: "SEO in Nigeria | MouseTech",
    description: "Technical SEO and ongoing optimization for Nigerian businesses.",
    url: "/services/seo-nigeria",
    type: "website",
  },
};

const faqs = [
  {
    q: "How long does SEO take to work?",
    a: "SEO is cumulative. Many sites see early improvements within 4–8 weeks, but competitive keywords often take 3–6 months. We focus on technical foundations first so growth compounds.",
  },
  {
    q: "Do you do Local SEO (Google Maps)?",
    a: "Yes. We optimize your Google Business Profile, NAP consistency, location pages, and review strategy so you can rank in your city for high-intent searches.",
  },
  {
    q: "Do you help with content?",
    a: "Yes. We can plan and write content that targets search intent (service pages + FAQs + supporting content) and link it together for topical authority.",
  },
  {
    q: "What’s included in technical SEO?",
    a: "Core Web Vitals, sitemap/robots, metadata, canonical, structured data (schema), internal linking, and crawl/indexing improvements.",
  },
];

export default function SeoNigeriaPage() {
  return (
    <ServiceLanding
      title="SEO in Nigeria"
      intro="Technical SEO and content strategy that help you rank for the searches that lead to sales."
      message="Hi MouseTech! I need SEO in Nigeria. Please audit my site and recommend a plan to rank for my services."
      action="Request an SEO audit"
      offer={{
        title: "What the work covers",
        items: [
          { title: "Technical SEO", body: "Core Web Vitals, schema, sitemap, canonical tags and crawl or indexing fixes." },
          { title: "Local SEO", body: "Google Business Profile, location pages, consistent contact details and a review strategy." },
          { title: "Content that ranks", body: "Service pages, FAQs and supporting content that build topical authority." },
        ],
      }}
      faqs={{ items: faqs }}
      related={[
        { href: "/services/web-development-nigeria", label: "Web development in Nigeria" },
        { href: "/locations", label: "Where we work" },
        { href: "/pricing", label: "Pricing" },
      ]}
    />
  );
}
