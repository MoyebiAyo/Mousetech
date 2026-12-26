import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import RowList from "@/components/ui/RowList";
import { buttonClass } from "@/components/ui/Button";
import { coreServices } from "@/data/services";

type SearchPageProps = {
  searchParams?: {
    q?: string;
  };
};

type SearchEntry = {
  title: string;
  description: string;
  href: string;
  keywords: string[];
};

const staticPages: SearchEntry[] = [
  {
    title: "Home",
    description:
      "MouseTech homepage with software solutions for web, mobile, and custom products.",
    href: "/",
    keywords: ["home", "homepage", "software solutions", "mousetech"],
  },
  {
    title: "Services",
    description:
      "Complete overview of MouseTech service offerings and delivery process.",
    href: "/services",
    keywords: ["services", "software services", "development services"],
  },
  {
    title: "Pricing",
    description: "Simple and transparent pricing plans for projects and support.",
    href: "/pricing",
    keywords: ["pricing", "cost", "plans", "packages"],
  },
  {
    title: "Portfolio",
    description: "Recent project work across web platforms and business solutions.",
    href: "/portfolio",
    keywords: ["portfolio", "projects", "case studies", "work"],
  },
  {
    title: "About",
    description:
      "MouseTech mission, values, and story as a software solutions company.",
    href: "/about",
    keywords: ["about", "company", "mission", "values", "team"],
  },
  {
    title: "FAQ",
    description: "Answers to common questions about services, timelines, and support.",
    href: "/faq",
    keywords: ["faq", "questions", "support", "help"],
  },
  {
    title: "Privacy Policy",
    description: "How MouseTech collects, uses, and protects personal information.",
    href: "/privacy",
    keywords: ["privacy", "policy", "data", "information"],
  },
  {
    title: "Terms of Service",
    description: "Terms and conditions for using MouseTech services.",
    href: "/terms",
    keywords: ["terms", "legal", "service terms", "conditions"],
  },
];

const serviceEntries: SearchEntry[] = coreServices.map((service) => ({
  title: service.title,
  description: service.description,
  href: `/services/${service.slug}`,
  keywords: [
    service.title,
    ...service.cardFeatures,
    ...service.features.slice(0, 3),
  ].map((item) => item.toLowerCase()),
}));

const searchableEntries = [...staticPages, ...serviceEntries];

export const metadata: Metadata = {
  title: "Search",
  description: "Search MouseTech pages and services.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function SearchPage({ searchParams }: SearchPageProps) {
  const query = searchParams?.q?.trim() ?? "";
  const normalizedQuery = query.toLowerCase();

  const results =
    normalizedQuery.length === 0
      ? []
      : searchableEntries.filter((entry) => {
          const haystack = [
            entry.title,
            entry.description,
            ...entry.keywords,
          ]
            .join(" ")
            .toLowerCase();
          return haystack.includes(normalizedQuery);
        });

  return (
    <>
      <PageHeader quiet title="Search">
        <form action="/search" method="get" role="search" className="flex w-full flex-wrap gap-3">
          <input
            type="search"
            name="q"
            defaultValue={query}
            aria-label="Search the site"
            placeholder="Try “pricing” or “SEO”"
            className="min-h-[48px] min-w-0 flex-1 basis-60 rounded-full border-2 border-bone/40 bg-black/60 px-6 text-base text-bone placeholder:text-ash"
          />
          <button type="submit" className={buttonClass("primary")}>
            Search
          </button>
        </form>
      </PageHeader>

      <section className="band">
        <div className="shell">
          <div className="max-w-4xl" aria-live="polite">
            {normalizedQuery.length === 0 ? (
              <p className="text-lead text-ash">Type a word above to find pages and services.</p>
            ) : results.length === 0 ? (
              <p className="text-lead text-ash">
                Nothing matches “{query}”. Try a shorter word, such as “website” or “cost”.
              </p>
            ) : (
              <>
                <p className="mb-8 text-lead text-ash">
                  {results.length} {results.length === 1 ? "result" : "results"} for “{query}”
                </p>
                <RowList
                  rows={results.map((result) => ({ title: result.title, body: result.description, href: result.href }))}
                />
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
