"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { whatsapp } from "@/lib/site";

const links = [
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Case studies", href: "/case-studies" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
];

const chatHref = whatsapp("Hi MouseTech! I'm interested in your software solutions. Can we discuss?");

export default function NavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="fixed inset-x-0 top-0 z-50 p-3 sm:px-5">
      <div className="relative z-10 flex h-[62px] items-center justify-between gap-5 rounded-full bg-black/85 pl-6 pr-2 ring-1 ring-bone/10 backdrop-blur-lg">
        <Link href="/" aria-label="Mouse Technologies home" className="flex-shrink-0">
          <Image src="/mouse-tech-logo-white.png" alt="Mouse Technologies" width={260} height={152} priority className="h-[44px] w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`block rounded-full px-4 py-2 font-semibold leading-tight transition-colors ${
                    isActive(link.href) ? "bg-bone text-black" : "text-bone hover:bg-bone/15"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={chatHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[46px] items-center rounded-full bg-orange px-6 font-bold leading-none text-black transition-colors hover:bg-bone sm:inline-flex"
          >
            Start a project
          </a>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="min-h-[46px] rounded-full bg-bone px-6 font-bold leading-none text-black lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-menu" aria-label="Main" className="on-orange fixed inset-0 overflow-y-auto bg-orange px-5 pb-8 pt-24 text-black lg:hidden">
          <ul>
            {links.map((link) => (
              <li key={link.href} className="border-b-[3px] border-black">
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className="giant block py-3 text-[clamp(3.2rem,17vw,6rem)]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href={chatHref} target="_blank" rel="noopener noreferrer" className="mt-7 flex min-h-[56px] items-center justify-center rounded-full bg-black font-bold text-bone">
            Start on WhatsApp
          </a>
        </nav>
      ) : null}
    </header>
  );
}
