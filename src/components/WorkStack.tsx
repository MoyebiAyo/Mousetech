import Link from "next/link";
import ButtonLink from "@/components/ui/Button";
import PosterTitle, { posterVars } from "@/components/ui/PosterTitle";
import WorkImage from "@/components/ui/WorkImage";
import ProjectCard from "@/components/ProjectCard";
import { caseStudies, projectColours, shortNames } from "@/data/caseStudies";

/** Projects on the home page. The rest are on /portfolio. */
const featured = ["eventpass", "jpcollins", "philsan-construct", "zahthic", "walts-foundation", "mouse-steam-club"];
const projects = caseStudies.filter((study) => featured.includes(study.slug));

export default function WorkStack() {
  return (
    <section id="work" className="pb-20 lg:pb-40">
      <div className="shell mb-7 flex flex-wrap items-end justify-between gap-6 lg:mb-14">
        <div style={posterVars("The work")}>
          <PosterTitle as="h2" title="The work" />
        </div>
        <ButtonLink href="/portfolio" variant="secondary" className="max-lg:hidden">
          See every project
        </ButtonLink>
      </div>

      {/* Phones: swipe through */}
      <ul className="swipe px-5 lg:hidden">
        {projects.map((study) => (
          <li key={study.slug} className="w-[82vw] max-w-[420px]">
            <ProjectCard study={study} className="h-[min(68svh,560px)]" />
          </li>
        ))}
        <li className="w-[60vw] max-w-[320px]">
          <Link href="/portfolio" className="flex h-full flex-col justify-end rounded-[28px] bg-orange p-6 text-black">
            <span className="giant text-[clamp(3rem,17vw,5.4rem)]">See them all</span>
          </Link>
        </li>
      </ul>

      <div data-stack className="hidden px-5 lg:block">
        {projects.map((study) => (
          <article key={study.slug} className="mb-4 lg:sticky lg:top-[92px] lg:mb-[14svh] lg:h-[calc(100svh-112px)] lg:min-h-[540px]">
            <div className={`relative grid h-full overflow-hidden rounded-[28px] p-6 sm:p-9 lg:grid-cols-[1fr_1.35fr] lg:gap-10 lg:p-12 ${projectColours[study.slug]}`}>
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
                    <Link href={`/portfolio/${study.slug}`} className="underline decoration-2 underline-offset-[6px] hover:no-underline">
                      See the project<span className="sr-only">: {study.title}</span>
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
