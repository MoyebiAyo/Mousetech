import type { Metadata } from "next";
import Link from "next/link";
import CTABanner from "@/components/CTABanner";
import PageHeader from "@/components/ui/PageHeader";
import { locations } from "@/data/locations";

export const metadata: Metadata = {
  title: "Locations",
  description:
    "MouseTech provides web development, SEO, and custom software across Nigeria. Explore services by city.",
  alternates: { canonical: "/locations" },
  openGraph: {
    title: "Locations | MouseTech",
    description:
      "Explore MouseTech services by city across Nigeria: web development, mobile apps, and custom software.",
    url: "/locations",
    type: "website",
  },
};

export default function LocationsPage() {
  return (
    <>
      <PageHeader
        title="All over Nigeria"
        intro="Web development across the country. Pick your city to see how we work there. If it isn't listed, we still deliver remotely anywhere in the country."
      />
      <section className="band">
        <div className="shell">
          <ul className="grid grid-cols-2 gap-x-5 border-t-2 border-bone sm:gap-x-12 lg:grid-cols-3">
            {locations.map((location) => (
              <li key={location.slug} className="border-b border-edge">
                <Link
                  href={`/locations/${location.slug}`}
                  aria-label={location.heroTitle}
                  className="big-row -mx-2 block px-2 py-4"
                >
                  <span className="big-title giant text-[clamp(1.25rem,6.3vw,2.8rem)] lg:text-[clamp(2.8rem,4.6vw,4.8rem)]">{location.city}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
