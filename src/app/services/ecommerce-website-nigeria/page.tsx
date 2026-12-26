import type { Metadata } from "next";
import ServiceLanding from "@/components/ServiceLanding";

export const metadata: Metadata = {
  title: "E-commerce Website in Nigeria",
  description:
    "Sell online with a fast, secure e-commerce website in Nigeria. Payments, inventory, order tracking, SEO foundations, and conversion-first UX.",
  keywords: [
    "ecommerce website Nigeria",
    "online store Nigeria",
    "payment integration Nigeria",
    "Paystack integration",
    "Flutterwave integration",
  ],
  alternates: { canonical: "/services/ecommerce-website-nigeria" },
  openGraph: {
    title: "E-commerce Website in Nigeria | MouseTech",
    description: "Fast, secure e-commerce websites with payments and SEO foundations.",
    url: "/services/ecommerce-website-nigeria",
    type: "website",
  },
};

const faqs = [
  {
    q: "Which payment gateways can you integrate?",
    a: "We commonly integrate Paystack and Flutterwave, and can also support bank transfer flows or other gateways depending on your needs.",
  },
  {
    q: "Can you manage inventory and orders?",
    a: "Yes. We can include product management, inventory tracking, order notifications, receipts, and admin dashboards depending on the package.",
  },
  {
    q: "Will my store be SEO-friendly?",
    a: "Yes. We implement strong technical SEO foundations (metadata, structured data, performance, clean URLs) and can offer ongoing SEO to compete in search.",
  },
  {
    q: "How long does it take?",
    a: "A simple store can launch in 3–6 weeks depending on product count and integrations. We’ll confirm timeline after a quick scoping chat.",
  },
];

export default function EcommerceNigeriaPage() {
  return (
    <ServiceLanding
      title="E-commerce websites in Nigeria"
      intro="Sell online with payments, inventory and order tracking, and a checkout that is easy to finish."
      message="Hi MouseTech! I want to build an e-commerce website in Nigeria with payments. Please share packages, timeline, and next steps."
      action="Get a free quote"
      secondary={{ href: "/pricing", label: "See pricing" }}
      offer={{
        title: "What your store includes",
        items: [
          { title: "Payments", body: "Paystack or Flutterwave integration, receipts and transaction reporting." },
          { title: "Store management", body: "Products, inventory, orders, delivery statuses and admin controls." },
          { title: "SEO and performance", body: "Fast load times, clean URLs, schema and SEO foundations from day one." },
        ],
      }}
      faqs={{ items: faqs }}
      related={[
        { href: "/services/seo-nigeria", label: "SEO in Nigeria" },
        { href: "/services/web-development-nigeria", label: "Web development in Nigeria" },
        { href: "/case-studies", label: "Case studies" },
      ]}
    />
  );
}
