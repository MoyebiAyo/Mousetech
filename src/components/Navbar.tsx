"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { whatsapp } from "@/lib/site";

const links = [
  { label: "Work", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
];

const chatHref = whatsapp("Hi MouseTech! I'm interested in your software solutions. Can we discuss?");

function Logo({ className }: { className: string }) {
  return (
    <Link href="/" aria-label="Mouse Technologies home" className="flex-shrink-0">
      <Image src="/mouse-tech-logo-white.png" alt="Mouse Technologies" width={260} height={152} priority className={`w-auto ${className}`} />
    </Link>
  );
}

/** Wide screens get a bar at the top. Phones and tablets get a bar at the bottom, in reach of a thumb. */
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
  const current = (href: string) => (isActive(href) ? ("page" as const) : undefined);

  return (
    <header>
      {/* Wide screens */}
      <div className="fixed inset-x-0 top-0 z-50 hidden p-3 px-5 lg:block">
        <div className="flex h-[62px] items-center justify-between gap-5 rounded-full bg-black/85 pl-6 pr-2 ring-1 ring-bone/10 backdrop-blur-lg">
          <Logo className="h-[44px]" />
          <nav aria-label="Main">
            <ul className="flex gap-1">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={current(link.href)}
                    className="block rounded-full px-4 py-2 font-semibold leading-tight text-bone transition-colors hover:bg-bone/15 aria-[current]:bg-bone aria-[current]:text-black"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={chatHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center rounded-full bg-orange px-6 font-bold leading-none text-black transition-colors hover:bg-bone"
          >
            Start a project
          </a>
        </div>
      </div>

      {/* Phones and tablets */}
      <div className="absolute left-5 top-4 z-40 sm:left-8 lg:hidden">
        <Logo className="h-[52px]" />
      </div>

      <nav
        id="mobile-menu"
        aria-label="Menu"
        hidden={!open}
        className="on-orange fixed inset-0 z-40 overflow-y-auto bg-orange text-black lg:hidden"
      >
        <ul className="flex min-h-full flex-col justify-end px-5 pb-[calc(7rem+env(safe-area-inset-bottom))] pt-10">
          {[{ label: "Home", href: "/" }, ...links].map((link) => (
            <li key={link.href} className="border-b-[3px] border-black">
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={link.href === "/" ? (pathname === "/" ? "page" : undefined) : current(link.href)}
                className="giant flex items-center justify-between py-3 text-[clamp(2.8rem,min(16vw,10.5svh),6rem)] after:h-4 after:w-4 after:rounded-full after:bg-black after:opacity-0 aria-[current]:after:opacity-100"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/client-intake" onClick={() => setOpen(false)} className="mt-5 flex min-h-[48px] items-center font-bold underline decoration-2 underline-offset-4">
              Fill in the intake form
            </Link>
          </li>
        </ul>
      </nav>

      <div data-dock className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-50 mx-auto flex max-w-md gap-2 lg:hidden">
        <div className="flex h-[62px] min-w-0 flex-1 items-center justify-between rounded-full bg-black/90 pl-1.5 pr-1.5 sm:pl-3 ring-1 ring-bone/20 backdrop-blur-lg">
          {links.slice(0, 3).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={current(link.href)}
              className="flex h-[48px] items-center rounded-full px-2 max-[349px]:last-of-type:hidden text-[0.9rem] font-bold leading-none text-bone aria-[current]:text-orange min-[380px]:px-2.5 sm:px-4"
            >
              {link.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="h-[50px] w-[66px] flex-shrink-0 rounded-full bg-bone text-[0.9rem] font-bold leading-none text-black"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
        <a
          href={chatHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Start on WhatsApp"
          className="flex h-[62px] w-[62px] flex-shrink-0 items-center justify-center rounded-full bg-orange text-black ring-1 ring-black/20"
        >
          <MessageCircle aria-hidden="true" className="h-7 w-7" strokeWidth={2.5} />
        </a>
      </div>
    </header>
  );
}
