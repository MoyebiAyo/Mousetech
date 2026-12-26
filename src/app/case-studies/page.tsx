import type { Metadata } from "next";
import Link from "next/link";
import CTABanner from "@/components/CTABanner";
import PageHeader from "@/components/ui/PageHeader";
import WorkImage from "@/components/ui/WorkImage";
import { caseStudies } from "@/data/caseStudies";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Real projects delivered by MouseTech: websites and software built for performance, SEO, and conversion.",
  alternates: { canonical: "/case-studies" },
  openGraph: {
    title: "Case Studies | MouseTech",
    description:
      "Real results from websites and software projects delivered by MouseTech.",
    url: "/case-studies",
    type: "website",
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHeader
        title="Case studies"
        intro="The problem, what we built and what changed, for each project we've shipped."
      />
      <section className="band">
        <ul className="shell space-y-16 lg:space-y-24">
          {caseStudies.map((cs, index) => (
            <li key={cs.slug} className="grid items-center gap-7 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
              <Link href={`/case-studies/${cs.slug}`} tabIndex={-1} aria-hidden="true" className="block">
                <WorkImage study={cs} sizes="(max-width: 1024px) 92vw, 680px" priority={index === 0} />
              </Link>
              <div>
                <h2 className="head">{cs.title}</h2>
                <p className="mt-1 font-bold text-ash">{cs.industry}</p>
                <p className="mt-5 max-w-md text-ash">{cs.problem}</p>
                <Link href={`/case-studies/${cs.slug}`} className="link mt-6 inline-block">
                  Read the {cs.title} case study
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <CTABanner title="You next?" />
    </>
  );
}
