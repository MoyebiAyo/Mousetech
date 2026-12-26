import PosterTitle, { posterVars } from "@/components/ui/PosterTitle";
import RowList from "@/components/ui/RowList";
import { coreServices } from "@/data/services";

const rows = [
  {
    title: "Web development",
    body: "Company sites, landing pages and web applications that load fast and work on every phone.",
    href: "/services/web-development",
  },
  {
    title: "Mobile apps",
    body: "iOS and Android apps from one codebase, including App Store and Play Store submission.",
    href: "/services/mobile-apps",
  },
  ...coreServices.map((service) => ({
    title: service.title,
    body: service.description,
    href: `/services/${service.slug}`,
  })),
];

export default function Services() {
  return (
    <section id="services" className="pb-24 lg:pb-40">
      <div className="shell">
        <div className="mb-8 lg:mb-14" style={posterVars("What we do")}>
          <PosterTitle as="h2" title="What we do" />
        </div>
        <RowList rows={rows} />
      </div>
    </section>
  );
}
