import Image from "next/image";
import ButtonLink from "@/components/ui/Button";
import { whatsapp } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <div aria-hidden="true" className="glow absolute inset-0 -z-20" />

      <div
        aria-hidden="true"
        className="giant absolute inset-x-0 top-[19svh] -z-10 flex origin-top scale-y-[1.75] select-none justify-center overflow-hidden pr-[1.2vw] text-[37.2vw] leading-[0.74] text-bone lg:top-[96px] lg:h-[29vw] lg:scale-y-100"
      >
        {"MOUSE".split("").map((letter, i) => (
          <span key={i} data-hero-letter={i} className="inline-block pt-[0.03em]">
            {letter}
          </span>
        ))}
      </div>

      {/* Click it */}
      <div
        data-mouse3d
        className="absolute left-1/2 top-[14svh] h-[62svh] w-[118vw] -translate-x-1/2 cursor-pointer touch-pan-y [mask-image:linear-gradient(#000_80%,transparent)] lg:[mask-image:linear-gradient(90deg,transparent_18%,#000_29%)] lg:top-0 lg:h-full lg:w-[min(96vw,118svh)]"
      >
        <Image
          data-poster
          src="/mouse.webp"
          alt=""
          width={1300}
          height={1300}
          priority
          sizes="100vw"
          className="absolute inset-0 h-full w-full object-contain"
        />
      </div>

      <div className="pointer-events-none w-full px-5 sm:px-8 lg:px-12 relative mt-auto flex flex-wrap items-end justify-between gap-x-10 gap-y-6 pb-28 pt-[69svh] lg:pb-11 lg:pt-0">
        <h1 className="max-w-[27ch] lg:max-w-[16ch] text-[clamp(1.55rem,2.5vw,2.6rem)] font-bold leading-[1.08] tracking-[-0.02em]">
          We build websites, apps and software worth clicking.
        </h1>
        <div className="pointer-events-auto flex items-center gap-3 max-sm:w-full max-sm:[&>a]:flex-1 max-sm:[&>a]:whitespace-nowrap max-sm:[&>a]:px-3">
          <ButtonLink href={whatsapp("Hi MouseTech! I'm interested in discussing a software solution for my business.")} >
            Start on WhatsApp
          </ButtonLink>
          <ButtonLink href="/portfolio" variant="secondary">
            See the work
          </ButtonLink>
        </div>
      </div>

      <p
        data-clicks
        className="absolute right-[7%] top-[62svh] hidden rotate-[-7deg] rounded-full bg-orange px-5 py-2.5 font-bold leading-none text-black lg:block"
      >
        Go on, click the mouse
      </p>
    </section>
  );
}
