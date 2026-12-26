import Image from "next/image";
import type { ReactNode } from "react";
import PosterTitle, { posterVars } from "@/components/ui/PosterTitle";

type PosterProps = {
  title: string;
  as?: "h1" | "h2";
  maxChars?: number;
  mouse?: "orange" | "bone";
  /** Leave the mouse out on phones, for pages where people come to do something. */
  quiet?: boolean;
  /** Shown on top of the title on phones, in place of the mouse. */
  art?: ReactNode;
  priority?: boolean;
};

/** A giant title with the mouse sitting on top of its last letters. */
export default function Poster({ title, as, maxChars, mouse = "orange", quiet, art, priority }: PosterProps) {
  const src = mouse === "orange" ? "/mouse-cut.webp" : "/mouse-bone-cut.webp";
  return (
    <div className="relative sm:w-fit" style={posterVars(title, maxChars)}>
      <PosterTitle title={title} as={as} maxChars={maxChars} />
      {art ? <div className="poster-art sm:hidden">{art}</div> : null}
      <div aria-hidden="true" data-parallax="0.16" className={`poster-mouse ${quiet || art ? "max-sm:hidden" : ""}`}>
        <Image src={src} alt="" width={980} height={832} priority={priority} sizes="(max-width: 640px) 78vw, 46vw" className="drift h-auto w-full" />
      </div>
    </div>
  );
}
