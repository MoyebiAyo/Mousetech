import Link from "next/link";
import type { ReactNode } from "react";
import Poster from "@/components/ui/Poster";

type PageHeaderProps = {
  title: string;
  intro?: ReactNode;
  back?: { href: string; label: string };
  /** Short header on phones, so a form or document starts straight away. */
  quiet?: boolean;
  /** Phone picture on top of the title, in place of the mouse. */
  art?: ReactNode;
  /** Buttons or a form shown under the intro. */
  children?: ReactNode;
};

/** Opening screen shared by every inner page. */
export default function PageHeader({ title, intro, back, quiet, art, children }: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="glow absolute inset-0 -z-20" />
      <div className={`shell flex flex-col pt-24 sm:min-h-[62svh] lg:min-h-[84svh] sm:justify-end sm:pb-16 sm:pt-36 ${quiet ? "pb-10" : "min-h-[88svh] pb-28"}`}>
        {back ? (
          <Link href={back.href} className="link relative z-30 mb-2 inline-flex min-h-[44px] w-fit items-center sm:mb-7">
            {back.label}
          </Link>
        ) : null}
        <Poster title={title} quiet={quiet} art={art} priority />
        <div className="relative z-30 mt-6 max-w-xl sm:max-w-sm sm:min-h-[15rem] lg:max-w-xl max-sm:mt-auto max-sm:pt-6 sm:mt-10">
          {intro ? <p className="text-lead font-medium text-bone">{intro}</p> : null}
          {children ? <div className="mt-7 flex flex-wrap gap-3 max-sm:[&>a]:flex-1 max-sm:[&>a]:whitespace-nowrap max-sm:[&>a]:px-3">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
