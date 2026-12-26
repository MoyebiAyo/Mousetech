import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceLanding from "@/components/ServiceLanding";
import JsonLd from "@/components/ui/JsonLd";
import RowList from "@/components/ui/RowList";
import SectionHeader from "@/components/ui/SectionHeader";
import { coreServices } from "@/data/services";
import { getLocationBySlug, locations } from "@/data/locations";
import { siteUrl } from "@/lib/site";

type LocationPageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return locations.map((location) => ({ slug: location.slug }));
}

export function generateMetadata({ params }: LocationPageProps): Metadata {
  const location = getLocationBySlug(params.slug);
  if (!location) return { title: "Location Not Found", robots: { index: false, follow: false } };

  const title = `${location.heroTitle} | MouseTech`;
  return {
    title: location.heroTitle,
    description: location.heroSubtitle,
    keywords: location.keywords,
    alternates: { canonical: `/locations/${location.slug}` },
    openGraph: {
      title,
      description: location.heroSubtitle,
      url: `/locations/${location.slug}`,
      type: "website",
    },
  };
}

export default function LocationPage({ params }: LocationPageProps) {
  const location = getLocationBySlug(params.slug);
  if (!location) notFound();

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/#localbusiness`,
    name: "MouseTech",
    url: siteUrl,
    image: `${siteUrl}/mouse-tech-logo.png`,
    telephone: "+234-807-893-3943",
    address: {
      "@type": "PostalAddress",
      addressCountry: "NG",
      addressRegion: "Lagos",
    },
    areaServed: [
      { "@type": "City", name: location.city },
      { "@type": "Country", name: "Nigeria" },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Web Development in ${location.city}`,
    provider: { "@id": `${siteUrl}/#localbusiness` },
    areaServed: { "@type": "City", name: location.city },
    serviceType: ["Web Development", "SEO", "Custom Software", "Maintenance"],
    url: `${siteUrl}/locations/${location.slug}`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Locations",
        item: `${siteUrl}/locations`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: location.city,
        item: `${siteUrl}/locations/${location.slug}`,
      },
    ],
  };

  const faqs = [
    {
      q: `Do you serve clients in ${location.city}?`,
      a: `Yes. We work with businesses in ${location.city} and across Nigeria. Projects can be delivered fully remotely, with calls and WhatsApp updates.`,
    },
    {
      q: "How much does a website cost?",
      a: "It depends on scope. We’ll recommend the best plan after a quick chat. We also run limited-time promos for simple websites when available.",
    },
    {
      q: "How long does it take to build?",
      a: "Small sites can ship in days, while larger websites and e-commerce projects usually take a few weeks. We confirm timeline before starting.",
    },
    {
      q: "Do you help with SEO and Google Maps?",
      a: "Yes. We implement technical SEO and can help optimize your Google Business Profile + location targeting for local searches.",
    },
  ];

  return (
    <>
      <JsonLd data={localBusinessSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />

      <ServiceLanding
        title={location.heroTitle}
        intro={location.heroSubtitle}
        back={{ href: "/locations", label: "All locations" }}
        message={`Hi MouseTech! I’m looking for web development in ${location.city}. I’d like a recommendation based on my needs. Can we discuss?`}
        action="Get a free quote"
        offer={{
          title: `What we build in ${location.city}`,
          intro: `We help businesses in ${location.city} launch websites and software that turn visitors into customers.`,
          items: [
            { title: "Websites that convert", body: "Landing pages and business sites designed for clarity and leads." },
            { title: "E-commerce and payments", body: "Sell online with secure payment and a smooth checkout." },
            { title: "SEO foundations", body: "Technical SEO, metadata, schema and performance best practices." },
            { title: "Ongoing support", body: "Updates, fixes and improvements when you need them." },
          ],
        }}
        faqs={{ title: `Working with us in ${location.city}`, items: faqs }}
        closing={{
          title: `Ready to build in ${location.city}?`,
          body: "Share what you need and we'll recommend the best approach, timeline and pricing.",
        }}
      >
        <section className="band bg-coal">
          <div className="shell space-y-10 lg:space-y-14">
            <SectionHeader title="Popular services" />
            <RowList
              rows={coreServices.slice(0, 5).map((service) => ({
                title: service.title,
                body: service.description,
                href: `/services/${service.slug}`,
              }))}
            />
          </div>
        </section>
      </ServiceLanding>
    </>
  );
}
