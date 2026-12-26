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
        <h2 className="giant mb-10 text-[clamp(5rem,17vw,18rem)] lg:mb-14" data-rise>
          What we do
        </h2>
        <RowList rows={rows} />
      </div>
    </section>
  );
}
