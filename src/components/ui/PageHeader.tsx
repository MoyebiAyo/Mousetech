import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  intro?: ReactNode;
  back?: { href: string; label: string };
  /** Buttons or a form shown under the intro. */
  children?: ReactNode;
};

const pictures = ["/mouse-back.webp", "/mouse.webp", "/mouse-side.webp"];

function titleSize(title: string) {
  if (title.length <= 7) return "text-[clamp(5.5rem,23vw,24rem)]";
  if (title.length <= 9) return "text-[clamp(4.6rem,19.5vw,20.5rem)]";
  if (title.length <= 16) return "text-[clamp(3rem,15vw,15.5rem)]";
  if (title.length <= 30) return "text-[clamp(2.9rem,14vw,3.6rem)] lg:text-[clamp(3.6rem,10.5vw,11rem)]";
  return "text-[clamp(2.7rem,12.5vw,3.4rem)] lg:text-[clamp(3.4rem,7.6vw,8rem)]";
}

/** Opening screen shared by every inner page. */
export default function PageHeader({ title, intro, back, children }: PageHeaderProps) {
  const picture = pictures[title.length % pictures.length];
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="glow absolute inset-0 -z-20" />
      <div className="shell flex min-h-[78svh] flex-col justify-end pb-12 pt-[74vw] sm:pt-36 lg:pb-16">
        <h1 className={`giant relative z-10 max-w-[14ch] text-bone [text-wrap:balance] ${titleSize(title)}`} data-rise>
          {title}
        </h1>
        <div
          aria-hidden="true"
          data-parallax="0.3"
          className="pointer-events-none absolute right-[-10%] top-16 -z-10 w-[74%] max-w-[900px] [mask-image:linear-gradient(90deg,transparent_2%,#000_24%)] sm:top-[8%] sm:right-[-8%] sm:w-[58%] lg:top-[2%]"
        >
          <Image src={picture} alt="" width={1300} height={1300} priority sizes="(max-width: 640px) 80vw, 900px" className="drift h-auto w-full" />
        </div>
        <div className="relative z-10 mt-8 max-w-xl">
          {intro ? <p className="text-lead font-medium text-bone">{intro}</p> : null}
          {back ? (
            <Link href={back.href} className="link mt-4 inline-block">
              {back.label}
            </Link>
          ) : null}
          {children ? <div className="mt-7 flex flex-wrap gap-3">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
