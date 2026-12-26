import Image from "next/image";
import type { ReactNode } from "react";
import ButtonLink from "@/components/ui/Button";
import { whatsapp } from "@/lib/site";

type CTABannerProps = {
  title?: ReactNode;
  body?: ReactNode;
  message?: string;
  secondary?: { label: string; href: string };
};

/** Closing poster on every page. */
export default function CTABanner({
  title = "Let’s click.",
  body = "Send a message and we'll recommend an approach, a timeline and a price. The first consultation is free.",
  message = "Hi MouseTech! I'd like to discuss a project.",
  secondary = { label: "Fill in the intake form", href: "/client-intake" },
}: CTABannerProps) {
  const short = typeof title === "string" && title.length <= 14;
  return (
    <section id="contact" className="on-orange relative isolate overflow-hidden bg-orange text-black">
      <div aria-hidden="true" data-parallax="0.4" className="pointer-events-none absolute -bottom-[12%] right-[-22%] -z-10 w-[100vw] max-w-[1000px] [mask-image:linear-gradient(90deg,transparent_2%,#000_24%)] sm:right-[-6%] sm:w-[62vw]">
        <Image src="/mouse-bone.webp" alt="" width={1300} height={1300} sizes="(max-width: 640px) 100vw, 62vw" className="drift h-auto w-full" />
      </div>
      <div className="shell flex min-h-[86svh] flex-col justify-between gap-16 py-16 lg:py-20">
        <h2
          data-rise
          className={`giant ${short ? "text-[clamp(7rem,25vw,27rem)]" : "max-w-[13ch] text-[clamp(4.2rem,12.5vw,13.5rem)]"}`}
        >
          {title}
        </h2>
        <div className="max-w-md pb-[52vw] sm:pb-0">
          <p className="text-lead font-medium">{body}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href={whatsapp(message)} variant="black">
              Chat on WhatsApp
            </ButtonLink>
            <ButtonLink href={secondary.href} variant="outline-black">
              {secondary.label}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
