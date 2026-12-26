import Image from "next/image";
import type { CaseStudy } from "@/data/caseStudies";

type WorkImageProps = { study: CaseStudy; sizes: string; priority?: boolean; className?: string };

/** Screenshot of a live project, or a poster tile when there isn't one yet. */
export default function WorkImage({ study, sizes, priority, className = "" }: WorkImageProps) {
  return (
    <div className={`relative aspect-[8/5] overflow-hidden rounded-2xl bg-teal ring-1 ring-bone/15 ${className}`}>
      {study.cover ? (
        <Image src={study.cover} alt={`${study.title} home page`} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      ) : (
        <div className="flex h-full items-center justify-center p-6 [container-type:inline-size]">
          <p className="giant max-w-[7ch] text-center text-[24cqw] text-bone">{study.title}</p>
        </div>
      )}
    </div>
  );
}
