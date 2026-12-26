export type CaseStudy = {
  slug: string;
  title: string;
  clientType: string;
  industry: string;
  summary: string;
  problem: string;
  solution: string;
  results: string[];
  stack: string[];
  timeline?: string;
  scope?: string[];
  metrics?: Array<{ label: string; value: string }>;
  testimonial?: { quote: string; name: string; role: string };
  screenshots?: Array<{ src: string; alt: string }>;
  /** Home page screenshot in /public, 8:5. */
  cover?: string;
  href?: string;
};

/** Background and text classes for each project, taken from its own site. */
export const projectColours: Record<string, string> = {
  eventpass: "bg-[#c8f560] text-black",
  jpcollins: "bg-[#10283a] text-bone",
  "philsan-construct": "bg-[#ffcd2e] text-black",
  zahthic: "bg-[#eef4dc] text-[#0d211c]",
  "walts-foundation": "bg-[#e29b3d] text-[#16241f]",
  "mouse-steam-club": "bg-teal text-bone",
  "ayodele-portfolio": "bg-[#f7cfe0] text-[#1c0b2b]",
  "dorcas-ayomide-portfolio": "bg-[#a94f2d] text-[#fbf7f0]",
  "praise-okwuchi-portfolio": "bg-bone text-black",
};

/** Names short enough for poster type. */
export const shortNames: Record<string, string> = {
  "philsan-construct": "Philsan",
  zahthic: "Zahthic",
  "walts-foundation": "Walts",
  "mouse-steam-club": "Mouse STEAM",
  "ayodele-portfolio": "Ayodele",
  "dorcas-ayomide-portfolio": "Dorcas",
  "praise-okwuchi-portfolio": "Praise",
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "eventpass",
    cover: "/work/eventpass.webp",
    title: "EventPass",
    clientType: "Product",
    industry: "Events / ticketing",
    summary:
      "An events platform built for organisers and attendees — ticketing, access control, and a smooth mobile-first experience from discovery to check-in.",
    problem:
      "Events needed a dependable way to sell and validate access without friction, with a product that stays fast when traffic spikes.",
    solution:
      "We engineered a focused flow for tickets, passes, and on-the-door verification, with performance and clarity as first-class concerns.",
    results: [
      "Clear attendee journey from ticket to entry",
      "Flows tuned for real-world event-day load",
      "Modern stack ready to extend with new features",
    ],
    stack: ["Next.js", "React", "TypeScript"],
    timeline: "Ongoing product development",
    scope: ["Product UX", "Ticketing & access flows", "Performance"],
    metrics: [
      { label: "Focus", value: "Events" },
      { label: "Experience", value: "Mobile-first" },
      { label: "Stack", value: "Next.js" },
    ],
    href: "https://www.theeventpass.com",
  },
  {
    slug: "jpcollins",
    cover: "/work/jpcollins.webp",
    title: "JPCollins",
    clientType: "Non-profit organisation",
    industry: "Education / Financial literacy",
    summary:
      "A website for a financial literacy organisation teaching teenagers, young professionals and women entrepreneurs across Nigeria.",
    problem:
      "JPCollins needed one place to explain its programmes, show its work in schools and take registrations.",
    solution:
      "We built a fast multi-page site covering programmes, testimonials, the team, certificates and climate credit awareness, with photo and video from the field and registration one tap away on every page.",
    results: [
      "Every programme explained in one place",
      "School visits shown in photos and video",
      "Registration button on every page",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Resend", "Vercel"],
    scope: ["Website design", "Front-end development", "Contact and registration forms"],
    href: "https://www.jpcolins.com",
  },
  {
    slug: "philsan-construct",
    cover: "/work/philsan-construct.webp",
    title: "Philsan Construct",
    clientType: "Building materials supplier",
    industry: "Construction / Procurement",
    summary:
      "A procurement website where builders browse materials, send a bill of quantities and order on WhatsApp.",
    problem:
      "Contractors were calling several suppliers to price one job. Philsan Construct needed a single place to show materials and take requests.",
    solution:
      "We built a product catalogue with quote requests, bill of quantities enquiries, hire and partner pages, a blog, and an admin area where the team manages products and images.",
    results: [
      "Materials listed with prices and quote requests",
      "WhatsApp enquiry from every page",
      "Products and images updated by the team, without a developer",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    scope: ["Website design", "Product catalogue", "Admin area", "Blog"],
    href: "https://www.philsanconstruct.com",
  },
  {
    slug: "zahthic",
    cover: "/work/zahthic.webp",
    title: "Zahthic Healthcare",
    clientType: "Healthcare organisation",
    industry: "Healthcare / Rehabilitation",
    summary:
      "A website for a rehabilitation-led healthcare organisation, covering its services, community programmes and consultation bookings.",
    problem:
      "Zahthic works across clinics, workplaces and communities, and needed a site that makes each service easy to find and a consultation easy to request.",
    solution:
      "We organised the services into three divisions with a page for each, then added a home for the SPACE school programme, a blog, a chat assistant and a dark mode.",
    results: [
      "Three service divisions, each easy to browse",
      "Consultation request from every page",
      "Testimonials managed from an admin dashboard",
    ],
    stack: [],
    scope: ["Website design", "Service pages", "Blog", "Chat assistant"],
    href: "https://www.zahthic.com",
  },
  {
    slug: "walts-foundation",
    cover: "/work/walts-foundation.webp",
    title: "Walts Foundation",
    clientType: "Non-profit organisation",
    industry: "Charity / Community development",
    summary:
      "A website for a registered Nigerian charity supporting girls, widows and orphans in rural communities.",
    problem:
      "Partners and donors want proof before they give. The foundation needed to show its registrations and its work in the field clearly.",
    solution:
      "We built a site around evidence: field photos and film, an outreach log, registration details and certificates, and clear routes to partner or support a programme.",
    results: [
      "Registration and certificates open for anyone to check",
      "Outreach log and gallery from the field",
      "Content the team can update from an admin dashboard",
    ],
    stack: ["HTML", "Tailwind CSS", "Decap CMS", "Vercel"],
    scope: ["Website design", "Front-end development", "Content management"],
    href: "https://www.waltscharityef.com",
  },
  {
    slug: "mouse-steam-club",
    title: "Mouse STEAM Club",
    clientType: "Education initiative",
    industry: "Education / STEM",
    summary:
      "A modern STEM learning platform that makes it easy for schools to run structured learning programs and publish interactive content.",
    problem:
      "The project needed a fast, modern platform to publish STEAM resources, keep students engaged, and remain easy to update over time.",
    solution:
      "We delivered a responsive web platform optimized for performance and discoverability, with clean navigation and content structure that scales.",
    results: [
      "Fast-loading pages optimized for modern devices",
      "Clear information architecture for easy discovery",
      "SEO-ready structure for long-term organic growth",
    ],
    stack: ["Next.js", "React", "TypeScript", "Vercel"],
    timeline: "4 weeks (design → build → launch)",
    scope: ["Information architecture", "Responsive UI", "Performance optimization", "SEO foundations"],
    metrics: [
      { label: "Page load feel", value: "Snappy" },
      { label: "SEO baseline", value: "Schema + sitemap" },
      { label: "UX goal", value: "Easy content discovery" },
    ],
    href: "https://steam.mousetech.app",
  },
  {
    slug: "ayodele-portfolio",
    cover: "/work/ayodele-portfolio.webp",
    title: "Ayodele Portfolio",
    clientType: "Personal brand",
    industry: "Creative / Portfolio",
    summary:
      "A premium portfolio experience designed to showcase work clearly, load instantly, and convert visitors into inquiries.",
    problem:
      "A portfolio site needed to feel premium, remain fast, and make it easy for visitors to contact the owner.",
    solution:
      "We built a clean, responsive site with performance-focused assets, clear CTAs, and a layout designed for scanning.",
    results: [
      "Improved readability and conversion-focused layout",
      "Mobile-first UI that looks premium on all screens",
      "Stronger first impression for prospects",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    timeline: "1–2 weeks",
    scope: ["Premium UI/UX", "Mobile-first layout", "Conversion-focused structure"],
    metrics: [
      { label: "Mobile UX", value: "Optimized" },
      { label: "Performance", value: "Fast assets" },
      { label: "Conversion", value: "Clear CTAs" },
    ],
    href: "https://ayo.mousetech.app",
  },
  {
    slug: "dorcas-ayomide-portfolio",
    cover: "/work/dorcas-ayomide-portfolio.webp",
    title: "Dorcas Ayomide Portfolio",
    clientType: "Professional services",
    industry: "Virtual Assistance",
    summary:
      "A simple, elegant website that clearly communicates services, builds trust, and makes it easy to reach out.",
    problem:
      "The client needed a clean online presence that explains services quickly and helps prospects take action.",
    solution:
      "We created a modern single-direction layout with clear sections, simple messaging, and contact-forward CTAs.",
    results: [
      "Professional online presence that builds credibility",
      "Clear service communication and faster decision-making",
      "Easy contact flow for inbound leads",
    ],
    stack: ["Next.js", "React", "Responsive UI"],
    timeline: "1–2 weeks",
    scope: ["Service positioning", "Trust blocks", "Contact-first flow"],
    testimonial: {
      quote:
        "The site looks clean and professional, and it’s easy for clients to understand my services and reach out.",
      name: "Dorcas Ayomide",
      role: "Virtual Assistant",
    },
    href: "https://dorcasayomide.vercel.app",
  },
  {
    slug: "praise-okwuchi-portfolio",
    cover: "/work/praise-okwuchi-portfolio.webp",
    title: "Praise Okwuchi Portfolio",
    clientType: "Personal brand",
    industry: "Creative / Portfolio",
    summary:
      "A polished portfolio site that presents work and personality clearly, stays fast on every device, and makes it effortless for visitors to connect.",
    problem:
      "The client needed a standout online presence that reflects their craft, loads quickly, and turns visitors into conversations.",
    solution:
      "We shipped a responsive, performance-minded site with strong typography, scannable sections, and obvious next steps to get in touch.",
    results: [
      "A memorable first impression that matches the client’s brand",
      "Smooth experience on mobile and desktop",
      "Simple path from discovery to contact",
    ],
    stack: ["Next.js", "React", "Responsive UI", "Vercel"],
    timeline: "1–2 weeks",
    scope: ["Portfolio structure", "Visual polish", "Contact flow"],
    metrics: [
      { label: "Hosting", value: "Vercel" },
      { label: "UX", value: "Mobile-first" },
      { label: "Goal", value: "Clear CTAs" },
    ],
    href: "https://praiseokwuchi.vercel.app",
  },
];

const lookup = new Map(caseStudies.map((cs) => [cs.slug, cs]));

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return lookup.get(slug);
}

