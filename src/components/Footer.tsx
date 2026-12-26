import Image from "next/image";
import Link from "next/link";
import { EMAIL, PHONE_HREF, PHONE_LABEL } from "@/lib/site";

const groups = [
  {
    title: "Services",
    links: [
      { label: "Web development", href: "/services/web-development" },
      { label: "Mobile apps", href: "/services/mobile-apps" },
      { label: "Online stores", href: "/services/ecommerce-website-nigeria" },
      { label: "SEO", href: "/services/seo-nigeria" },
      { label: "All services", href: "/services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Case studies", href: "/case-studies" },
      { label: "Pricing", href: "/pricing" },
      { label: "Vibecode masterclass", href: "/vibecode" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Client intake form", href: "/client-intake" },
      { label: "Where we work", href: "/locations" },
      { label: "Search", href: "/search" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-black text-ash">
      <div className="shell py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Image src="/mouse-tech-logo-white.png" alt="Mouse Technologies" width={260} height={152} className="h-[110px] w-auto" />
            <p className="mt-6 max-w-sm">
              Websites, mobile apps and custom software, designed, built and maintained for businesses and organisations.
            </p>
            <address className="mt-6 space-y-1 not-italic">
              <a href={`mailto:${EMAIL}`} className="block w-fit font-bold text-bone hover:underline">
                {EMAIL}
              </a>
              <a href={PHONE_HREF} className="block w-fit font-bold text-bone hover:underline">
                {PHONE_LABEL}
              </a>
              <p>Lagos, Nigeria, and remote nationwide</p>
            </address>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {groups.map((group) => (
              <div key={group.title}>
                <h2 className="font-extrabold text-bone">{group.title}</h2>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="hover:text-bone hover:underline">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-edge pt-6 text-base">
          <p>© {new Date().getFullYear()} Mouse Technologies</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-bone hover:underline">Privacy policy</Link>
            <Link href="/terms" className="hover:text-bone hover:underline">Terms of service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
