import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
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
      { label: "Our work", href: "/portfolio" },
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
      <div className="shell pb-32 pt-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Image src="/mouse-tech-logo-white.png" alt="Mouse Technologies" width={260} height={152} className="h-[84px] w-auto sm:h-[110px]" />
            <p className="mt-6 max-w-sm">
              Websites, mobile apps and custom software, designed, built and maintained for businesses and organisations.
            </p>
            <address className="mt-6 space-y-1 not-italic max-sm:[&>a]:py-1 max-sm:[&>a]:text-2xl max-sm:[&>a]:tracking-tight">
              <a href={`mailto:${EMAIL}`} className="block w-fit font-bold text-bone hover:underline">
                {EMAIL}
              </a>
              <a href={PHONE_HREF} className="block w-fit font-bold text-bone hover:underline">
                {PHONE_LABEL}
              </a>
              <p>Abuja, Nigeria, and remote nationwide</p>
            </address>
          </div>

          <nav aria-label="Footer" className="hidden gap-10 sm:grid sm:grid-cols-3">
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

          {/* Phones: one group open at a time */}
          <nav aria-label="Footer" className="border-t border-edge sm:hidden">
            {groups.map((group) => (
              <details key={group.title} name="footer" className="faq-row border-b border-edge">
                <summary className="flex min-h-[64px] cursor-pointer items-center justify-between text-xl font-bold text-bone">
                  {group.title}
                  <Plus aria-hidden="true" className="faq-mark h-7 w-7 text-orange transition-transform duration-200" strokeWidth={2.5} />
                </summary>
                <ul className="pb-4">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="flex min-h-[46px] items-center text-lg">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-edge pt-6 text-base">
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
