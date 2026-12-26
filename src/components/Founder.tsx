import Image from "next/image";
import ButtonLink from "@/components/ui/Button";

/** The person behind the studio, cut out in front of his own name. */
export default function Founder() {
  return (
    <section id="founder" className="on-bone relative isolate overflow-hidden bg-bone text-black">
      <div className="shell relative flex flex-col pt-16 lg:min-h-[108svh] lg:pt-24">
        <p aria-hidden="true" data-parallax="-0.25" className="giant whitespace-nowrap text-center text-[27.5vw] leading-[0.76]">
          Ayodele
        </p>
        <div className="relative z-10 mt-[-13vw] flex flex-1 flex-col lg:mt-[-13vw] lg:grid lg:grid-cols-[1fr_minmax(0,42vw)_1fr] lg:items-end lg:gap-8">
          <h2 className="order-2 mt-8 text-[clamp(1.55rem,2.2vw,2.3rem)] font-bold leading-[1.1] tracking-[-0.02em] lg:order-none lg:mt-0 lg:pb-20">
            Run by a designer who codes, and a coder who designs.
          </h2>
          <div className="relative mx-auto w-[78vw] max-w-[640px] lg:w-full">
            <div aria-hidden="true" className="absolute inset-x-[4%] bottom-0 aspect-square rounded-full bg-orange" />
            <Image
              src="/ayodele-cutout.webp"
              alt="Ayodele Moyebi, founder of Mouse Technologies"
              width={716}
              height={1137}
              sizes="(max-width: 1024px) 78vw, 640px"
              className="relative mx-auto h-auto w-[82%] grayscale contrast-[1.1]"
            />
          </div>
          <div className="order-3 pb-16 pt-6 lg:order-none lg:pb-20">
            <p className="text-lead font-medium">
              Ayodele Moyebi founded Mouse Technologies in 2025. He is a hands-on developer, so you deal with
              someone who makes the thing.
            </p>
            <ButtonLink href="/about" variant="black" className="mt-6">
              About us
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
