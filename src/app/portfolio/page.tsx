import type { Metadata } from "next";
import Link from "next/link";
import CTABanner from "@/components/CTABanner";
import PageHeader from "@/components/ui/PageHeader";
import WorkImage from "@/components/ui/WorkImage";
import ProjectCard from "@/components/ProjectCard";
import { caseStudies } from "@/data/caseStudies";

export const metadata: Metadata = {
  title: "Our Work: Web and Software Projects",
  description: "Explore our portfolio of successful web development, mobile apps, and custom software projects for businesses across Nigeria.",
  keywords: ["portfolio", "web development projects", "mobile app examples", "software case studies", "MouseTech work"],
};

const projectTypes: Record<string, string> = {
  eventpass: "Custom software",
  "mouse-steam-club": "Custom software",
};

const projects = caseStudies.map((study) => ({
  study,
  type: projectTypes[study.slug] ?? "Web development",
}));

const categories = ["All", ...Array.from(new Set(projects.map((project) => project.type)))];

type PortfolioPageProps = {
  searchParams?: {
    category?: string;
  };
};

export default function PortfolioPage({ searchParams }: PortfolioPageProps) {
  const requested = searchParams?.category?.toLowerCase();
  const selected = categories.find((category) => category.toLowerCase() === requested) ?? "All";
  const visible = projects.filter((project) => selected === "All" || project.type === selected);

  return (
    <>
      <PageHeader
        title="Our work"
        intro="Every project here is one we designed and built. Open one to see the problem, what we made and the live site."
      />

      <section className="band">
        <div className="shell">
          <nav aria-label="Filter projects" className="swipe -mx-5 mb-7 px-5 sm:mx-0 sm:mb-12 sm:flex-wrap sm:px-0">
            {categories.map((category) => (
              <Link
                key={category}
                href={category === "All" ? "/portfolio" : `/portfolio?category=${encodeURIComponent(category)}`}
                scroll={false}
                aria-current={category === selected ? "true" : undefined}
                className={`whitespace-nowrap rounded-full border-2 px-5 py-2.5 font-bold leading-tight transition-colors ${
                  category === selected ? "border-orange bg-orange text-black" : "border-edge text-bone hover:border-orange"
                }`}
              >
                {category}
              </Link>
            ))}
          </nav>

          {/* Phones: cards that stack as you scroll */}
          <ul className="-mx-2 space-y-3 md:hidden">
            {visible.map(({ study }, index) => (
              <li key={study.slug} className="sticky top-3">
                <ProjectCard study={study} priority={index === 0} className="h-[min(76svh,620px)]" />
              </li>
            ))}
          </ul>

          <ul className="hidden gap-x-10 gap-y-14 md:grid md:grid-cols-2 lg:gap-y-20">
            {visible.map(({ study, type }, index) => {
              const wide = index === 0 && visible.length % 2 === 1;
              return (
                <li key={study.slug} className={wide ? "md:col-span-2" : undefined}>
                  <Link href={`/portfolio/${study.slug}`} tabIndex={-1} aria-hidden="true" className="block">
                    <WorkImage
                    study={study}
                    sizes={wide ? "(max-width: 1280px) 92vw, 1184px" : "(max-width: 768px) 92vw, 572px"}
                    priority={index === 0}
                  />
                  </Link>
                  <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h2 className="giant text-[clamp(2.6rem,5vw,5rem)]">{study.title}</h2>
                    <p className="font-bold text-ash">{type}</p>
                  </div>
                  <p className="mt-2 max-w-[60ch] text-ash">{study.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-x-7 gap-y-2">
                    {study.href ? (
                      <a href={study.href} target="_blank" rel="noopener noreferrer" className="link">
                        Visit site<span className="sr-only">: {study.title}</span>
                      </a>
                    ) : null}
                    <Link href={`/portfolio/${study.slug}`} className="link">
                      See the project<span className="sr-only">: {study.title}</span>
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CTABanner
        title="Ready to add yours?"
        message="Hi MouseTech! I saw your portfolio and I'm interested in discussing a project."
        secondary={{ label: "See pricing", href: "/pricing" }}
      />
    </>
  );
}
