import type { ReactNode } from "react";
import ButtonLink from "@/components/ui/Button";
import Poster from "@/components/ui/Poster";
import { whatsapp } from "@/lib/site";

type CTABannerProps = {
  title?: string;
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
  return (
    <section id="contact" className="on-orange relative isolate overflow-hidden bg-orange text-black">
      <div className="shell flex flex-col justify-between pb-14 pt-14 sm:gap-16 sm:pb-20 sm:pt-28 lg:min-h-[92svh]">
        <Poster title={title} as="h2" maxChars={title.length <= 14 ? 8 : 11} mouse="bone" />
        <div className="relative z-30 max-w-md max-sm:pt-6 sm:max-lg:max-w-sm">
          <p className="text-lead font-medium">{body}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
