import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import CTABanner from "@/components/CTABanner";
import ButtonLink from "@/components/ui/Button";
import CheckList from "@/components/ui/CheckList";
import JsonLd from "@/components/ui/JsonLd";
import PageHeader from "@/components/ui/PageHeader";
import WorkImage from "@/components/ui/WorkImage";
import { caseStudies, getCaseStudyBySlug, projectColours, shortNames } from "@/data/caseStudies";
import { siteUrl } from "@/lib/site";

type CaseStudyPageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export function generateMetadata({ params }: CaseStudyPageProps): Metadata {
  const cs = getCaseStudyBySlug(params.slug);
  if (!cs) return { title: "Case Study Not Found", robots: { index: false, follow: false } };

  const title = `${cs.title} Case Study | MouseTech`;
  return {
    title: `${cs.title} Case Study`,
    description: cs.summary,
    alternates: { canonical: `/portfolio/${cs.slug}` },
    openGraph: {
      title,
      description: cs.summary,
      url: `/portfolio/${cs.slug}`,
      type: "article",
    },
  };
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  const cs = getCaseStudyBySlug(params.slug);
  if (!cs) notFound();

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/#localbusiness`,
    name: "MouseTech",
    url: siteUrl,
    image: `${siteUrl}/mouse-tech-logo.png`,
    telephone: "+234-807-893-3943",
    address: { "@type": "PostalAddress", addressCountry: "NG", addressLocality: "Abuja", addressRegion: "FCT" },
  };

  const caseStudySchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${cs.title} — Case Study`,
    about: cs.industry,
    description: cs.summary,
    author: { "@id": `${siteUrl}/#localbusiness` },
    publisher: { "@id": `${siteUrl}/#localbusiness` },
    url: `${siteUrl}/portfolio/${cs.slug}`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Our Work",
        item: `${siteUrl}/portfolio`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: cs.title,
        item: `${siteUrl}/portfolio/${cs.slug}`,
      },
    ],
  };

  const next = caseStudies[(caseStudies.indexOf(cs) + 1) % caseStudies.length];
  const message = `Hi MouseTech! I saw ${cs.title} on your site and I’d like something similar for my business. Can we discuss?`;

  const facts = [
    { label: "Industry", value: cs.industry },
    { label: "Client", value: cs.clientType },
    ...(cs.timeline ? [{ label: "Timeline", value: cs.timeline }] : []),
    ...(cs.stack.length ? [{ label: "Built with", value: cs.stack.join(", ") }] : []),
    ...(cs.metrics ?? []),
  ];

  return (
    <>
      <JsonLd data={localBusinessSchema} />
      <JsonLd data={caseStudySchema} />
      <JsonLd data={breadcrumbSchema} />

      <PageHeader title={cs.title}
        intro={cs.summary}
        art={cs.cover ? <WorkImage study={cs} sizes="92vw" priority className="ml-auto w-[88vw] rotate-[-3deg] shadow-[0_30px_60px_-10px_rgba(0,0,0,0.8)]" /> : undefined}
        back={{ href: "/portfolio", label: "All work" }}>
        {cs.href ? <ButtonLink href={cs.href}>Visit the live site</ButtonLink> : null}
      </PageHeader>

      <section className="band">
        <div className="shell">
          {cs.cover ? (
            <WorkImage study={cs} sizes="(max-width: 1280px) 92vw, 1184px" className="mb-20 max-sm:hidden" />
          ) : null}

          <div className="grid gap-14 lg:grid-cols-[1.7fr_1fr] lg:gap-20">
            <div className="space-y-12">
              <div>
                <h2 className="head">The problem</h2>
                <p className="mt-4 max-w-[60ch] text-lead text-ash">{cs.problem}</p>
              </div>
              <div>
                <h2 className="head">What we built</h2>
                <p className="mt-4 max-w-[60ch] text-lead text-ash">{cs.solution}</p>
              </div>
              <div>
                <h2 className="head">The result</h2>
                <CheckList items={cs.results} className="mt-5" />
              </div>
              {cs.testimonial ? (
                <figure className="border-l-[6px] border-orange pl-6 sm:pl-8">
                  <blockquote className="text-2xl font-extrabold leading-snug tracking-tight">“{cs.testimonial.quote}”</blockquote>
                  <figcaption className="mt-4">
                    <span className="block font-extrabold">{cs.testimonial.name}</span>
                    <span className="text-ash">{cs.testimonial.role}</span>
                  </figcaption>
                </figure>
              ) : null}
              {cs.screenshots?.length ? (
                <div className="grid gap-6 sm:grid-cols-2">
                  {cs.screenshots.map((shot) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={shot.src} src={shot.src} alt={shot.alt} className="h-auto w-full rounded-xl ring-1 ring-bone/10" />
                  ))}
                </div>
              ) : null}
            </div>

            <aside className="rounded-2xl bg-coal p-7 sm:p-9 lg:self-start">
              <h2 className="text-xl font-extrabold tracking-tight">Project details</h2>
              <dl className="mt-5 grid grid-cols-2 gap-x-5 gap-y-4 lg:block lg:space-y-4">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-extrabold">{fact.label}</dt>
                    <dd className="text-ash">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              {cs.scope?.length ? (
                <>
                  <h3 className="mt-6 font-extrabold">Scope</h3>
                  <ul className="mt-1 text-ash">
                    {cs.scope.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              ) : null}
            </aside>
          </div>
        </div>
      </section>

      <Link href={`/portfolio/${next.slug}`} className={`block ${projectColours[next.slug]}`}>
        <span className="shell flex flex-wrap items-end justify-between gap-x-10 gap-y-4 py-12 lg:py-20">
          <span>
            <span className="block text-lead font-bold">Next project</span>
            <span className="giant mt-3 block text-[clamp(3.4rem,13vw,13rem)]">{shortNames[next.slug] ?? next.title}</span>
          </span>
          <ArrowRight aria-hidden="true" className="h-14 w-14 lg:h-28 lg:w-28" strokeWidth={2.5} />
        </span>
      </Link>

      <CTABanner title="Want something similar?" message={message} />
    </>
  );
}
