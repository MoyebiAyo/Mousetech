import type { Metadata } from "next";
import ServiceLanding from "@/components/ServiceLanding";
import type { Plan } from "@/data/pricing";

export const metadata: Metadata = {
  title: "Web Development Services in Nigeria",
  description: "Professional web development services in Nigeria. Custom websites, e-commerce platforms, and web applications built with modern technologies.",
  keywords: ["web development Nigeria", "website design Lagos", "custom web development", "e-commerce development", "responsive websites"],
};

const ask = (name: string) => `Hi MouseTech! I'm interested in the ${name} package.`;

const packages: Plan[] = [
  {
    name: "Starter website",
    price: "₦150,000",
    description: "For small businesses and startups.",
    features: [
      "Up to 5 pages",
      "Mobile responsive design",
      "Contact form integration",
      "Basic SEO setup",
      "1 month free support",
      "SSL certificate",
    ],
    cta: "Ask about Starter",
    message: ask("Starter Website"),
  },
  {
    name: "Business website",
    price: "₦400,000",
    description: "For growing businesses.",
    features: [
      "Up to 15 pages",
      "Custom design and branding",
      "CMS integration",
      "Advanced SEO optimisation",
      "Blog functionality",
      "Analytics setup",
      "3 months free support",
      "Performance optimisation",
    ],
    popular: true,
    cta: "Ask about Business",
    message: ask("Business Website"),
  },
  {
    name: "E-commerce platform",
    price: "From ₦700,000",
    description: "A full-featured online store.",
    features: [
      "Unlimited products",
      "Payment gateway integration",
      "Inventory management",
      "Customer accounts",
      "Order tracking system",
      "Advanced analytics",
      "6 months free support",
      "Security features",
    ],
    cta: "Ask about E-commerce",
    message: ask("E-Commerce Platform"),
  },
];

export default function WebDevelopmentPage() {
  return (
    <ServiceLanding
      title="Web development"
      intro="Professional websites that turn visitors into customers: fast, secure and built around your business."
      message="Hi MouseTech! I'm interested in web development services."
      action="Get a free quote"
      secondary={{ href: "/portfolio", label: "See our work" }}
      offer={{
        title: "What we offer",
        items: [
          { title: "Responsive design", body: "Mobile-first websites that look right on every device." },
          { title: "Modern tech stack", body: "Built with Next.js, React and current web technologies." },
          { title: "Performance", body: "Fast load times and smooth user experiences." },
          { title: "Custom UI and UX", body: "Intuitive design tailored to your brand." },
          { title: "Scalable architecture", body: "Built to grow with your business." },
          { title: "Ongoing support", body: "Continuous maintenance and technical support." },
        ],
      }}
      packages={{ title: "Web development packages", intro: "Choose the package that fits your needs.", plans: packages }}
      closing={{ title: "Need something custom?", body: "Every business is different. Tell us your requirements and we'll plan a site that fits them." }}
    />
  );
}
