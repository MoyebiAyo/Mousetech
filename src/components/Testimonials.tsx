import Link from "next/link";
import { caseStudies } from "@/data/caseStudies";

/** Uses the first case study with a client quote. */
export default function Testimonials() {
  const study = caseStudies.find((cs) => cs.testimonial);
  if (!study?.testimonial) return null;

  return (
    <section id="testimonials" className="band">
      <figure className="shell">
        <blockquote data-fill className="giant max-w-[26ch] text-[clamp(2.5rem,11.6vw,5rem)] lg:text-[clamp(2.7rem,6.8vw,7.2rem)] leading-[0.98] [text-wrap:balance]">
          “{study.testimonial.quote}”
        </blockquote>
        <figcaption className="mt-10 flex flex-wrap items-baseline gap-x-8 gap-y-2 text-lead">
          <span>
            <strong>{study.testimonial.name}</strong>, {study.testimonial.role}
          </span>
          <Link href={`/portfolio/${study.slug}`} className="link">
            See her site
          </Link>
        </figcaption>
      </figure>
    </section>
  );
}
