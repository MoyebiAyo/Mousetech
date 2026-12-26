export type Plan = {
  name: string;
  price: string;
  description: string;
  features: string[];
  /** Highlights the plan. */
  popular?: boolean;
  /** Label on the highlighted plan. Defaults to "Most popular". */
  badge?: string;
  cta: string;
  message: string;
};

export const plans: Plan[] = [
  {
    name: "Starter",
    price: "₦150k – ₦300k",
    description: "For small businesses and individuals getting online.",
    features: [
      "5–8 page custom website",
      "Mobile-responsive design",
      "Managed hosting and SSL",
      "3 content updates a month",
      "Basic SEO setup",
      "Monthly report",
      "Email support",
    ],
    cta: "Ask about Starter",
    message:
      "Hi MouseTech! I'm interested in your Starter Package (₦150k-₦300k) for my business. Can we discuss getting started?",
  },
  {
    name: "Growth",
    price: "₦400k – ₦700k",
    description: "For growing businesses that need a serious digital presence.",
    features: [
      "15-page custom website",
      "Advanced custom design",
      "CDN and performance suite",
      "Unlimited content updates",
      "Full SEO management",
      "E-commerce integration",
      "Priority support and calls",
      "Custom analytics dashboard",
    ],
    popular: true,
    cta: "Ask about Growth",
    message:
      "Hi MouseTech! I'm interested in your Growth Package (₦400k-₦700k). I need a professional website with e-commerce and full SEO. Can we schedule a call?",
  },
  {
    name: "Enterprise",
    price: "From ₦1M",
    description: "For complex, high-traffic or multi-platform operations.",
    features: [
      "Unlimited pages and complexity",
      "Dedicated design and development team",
      "Multi-platform solutions",
      "Custom integrations and APIs",
      "SLA guarantees",
      "Dedicated account director",
      "24/7 phone support",
      "Quarterly strategy sessions",
    ],
    cta: "Ask about Enterprise",
    message:
      "Hi MouseTech! I'm interested in your Enterprise Package (₦1M+) for our organization. We need a custom solution with dedicated support. Can we discuss our requirements?",
  },
];

type Cell = string | boolean;

export const comparisons: Array<{ feature: string; values: [Cell, Cell, Cell] }> = [
  { feature: "Custom design", values: [true, true, true] },
  { feature: "Mobile responsive", values: [true, true, true] },
  { feature: "SSL certificate", values: [true, true, true] },
  { feature: "Content updates", values: ["3 a month", "Unlimited", "Unlimited"] },
  { feature: "SEO management", values: ["Basic", "Full", "Advanced"] },
  { feature: "E-commerce", values: [false, true, true] },
  { feature: "Analytics dashboard", values: ["Basic", "Custom", "Advanced"] },
  { feature: "Support", values: ["Email", "Priority", "24/7 phone"] },
];

/** Shown on the pricing page only between these dates (WAT). */
export const promo = {
  startsAt: new Date("2026-04-28T00:00:00+01:00"),
  endsAt: new Date("2026-05-12T23:59:59+01:00"),
  price: "₦50,000",
  windowLabel: "28 April to 12 May 2026",
  includes: [
    "1–3 page website (landing page or business profile)",
    "Mobile-responsive design",
    "Basic on-page SEO (titles, descriptions, sitemap)",
    "Contact button and WhatsApp click-to-chat",
    "Fast loading and image optimisation",
    "Launch-ready on your hosting (or we guide setup)",
    "3 rounds of revisions",
    "Delivery in 3–5 business days after we receive your content",
  ],
  excludes: "E-commerce, complex dashboards and custom web apps are quoted separately.",
  message:
    "Hi MouseTech! I want to claim the limited-time website promo for ₦50,000. Please share what’s included, the next steps, and how we can start today.",
};

export function isPromoActive(now: Date = new Date()) {
  return now >= promo.startsAt && now <= promo.endsAt;
}
