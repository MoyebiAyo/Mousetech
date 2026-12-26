import Link from "next/link";
import WorkImage from "@/components/ui/WorkImage";
import { projectColours, shortNames, type CaseStudy } from "@/data/caseStudies";

/** Phone card: picture first, whole card opens the project. */
export default function ProjectCard({ study, className = "", priority }: { study: CaseStudy; className?: string; priority?: boolean }) {
  return (
    <Link
      href={`/portfolio/${study.slug}`}
      className={`flex flex-col overflow-hidden rounded-[28px] ${projectColours[study.slug]} ${className}`}
    >
      <div className="flex-1 overflow-hidden px-5 pt-7">
        {study.cover ? (
          <WorkImage study={study} priority={priority} sizes="150vw" className="w-[165%] rotate-[-4deg] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)]" />
        ) : (
          <p aria-hidden="true" className="giant whitespace-nowrap text-[44vw] leading-[0.9] text-orange">Steam</p>
        )}
      </div>
      <div className="p-6 pt-7">
        <h3 className="giant whitespace-nowrap text-[clamp(2.6rem,16vw,5.4rem)]">{shortNames[study.slug] ?? study.title}</h3>
        <p className="mt-3 line-clamp-3 font-medium leading-snug">{study.summary}</p>
        <span className="mt-5 inline-block font-bold underline decoration-2 underline-offset-[6px]">See the project</span>
      </div>
    </Link>
  );
}
