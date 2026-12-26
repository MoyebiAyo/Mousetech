import Link from "next/link";
import ButtonLink from "@/components/ui/Button";
import WorkImage from "@/components/ui/WorkImage";
import { caseStudies } from "@/data/caseStudies";

/** Projects on the home page, with sheet colours from their own sites. The rest are on /portfolio. */
const sheets: Record<string, string> = {
  eventpass: "bg-[#c8f560] text-black",
  jpcollins: "bg-[#10283a] text-bone",
  "philsan-construct": "bg-[#ffcd2e] text-black",
  zahthic: "bg-[#eef4dc] text-[#0d211c]",
  "walts-foundation": "bg-[#e29b3d] text-[#16241f]",
  "mouse-steam-club": "bg-teal text-bone",
};

const shortNames: Record<string, string> = {
  "philsan-construct": "Philsan",
  zahthic: "Zahthic",
  "walts-foundation": "Walts",
};

export default function WorkStack() {
  return (
    <section id="work" className="pb-24 lg:pb-40">
      <div className="shell mb-10 flex flex-wrap items-end justify-between gap-6 lg:mb-14">
        <h2 className="giant text-[clamp(5rem,17vw,18rem)]" data-rise>
          The work
        </h2>
        <ButtonLink href="/portfolio" variant="secondary">
          See every project
        </ButtonLink>
      </div>

      <div data-stack className="px-3 sm:px-5">
        {caseStudies.filter((study) => sheets[study.slug]).map((study) => (
          <article key={study.slug} className="mb-4 lg:sticky lg:top-[92px] lg:mb-[14svh] lg:h-[calc(100svh-112px)] lg:min-h-[540px]">
            <div className={`relative grid h-full overflow-hidden rounded-[28px] p-6 sm:p-9 lg:grid-cols-[1fr_1.35fr] lg:gap-10 lg:p-12 ${sheets[study.slug]}`}>
              <div className="flex flex-col justify-between gap-8">
                <h3 className="giant max-w-[7ch] text-[clamp(4rem,9.4vw,10.5rem)]">{shortNames[study.slug] ?? study.title}</h3>
                <div>
                  <p className="max-w-md text-lead font-medium">{study.summary}</p>
                  <div className="mt-6 flex flex-wrap gap-x-7 gap-y-2 text-lg font-bold">
                    {study.href ? (
                      <a href={study.href} target="_blank" rel="noopener noreferrer" className="underline decoration-2 underline-offset-[6px] hover:no-underline">
                        Visit site<span className="sr-only">: {study.title}</span>
                      </a>
                    ) : null}
                    <Link href={`/case-studies/${study.slug}`} className="underline decoration-2 underline-offset-[6px] hover:no-underline">
                      How we built it<span className="sr-only">: {study.title}</span>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="mt-8 flex items-center lg:mt-0">
                {study.cover ? (
                  <WorkImage
                    study={study}
                    sizes="(max-width: 1024px) 92vw, 56vw"
                    className="w-full rotate-[1.5deg] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] lg:w-[108%] lg:flex-shrink-0 lg:rotate-[3deg]"
                  />
                ) : (
                  <p aria-hidden="true" className="giant hidden w-full whitespace-nowrap text-right text-[21.5vw] text-orange lg:block">
                    Steam
                  </p>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
