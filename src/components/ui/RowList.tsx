import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Row = { title: string; body: string; href?: string };

const cell = "items-center gap-x-10 gap-y-2 py-5 sm:grid sm:grid-cols-[1.5fr_1fr] sm:py-6 lg:py-7";

/** Poster-size list. Linked rows flood orange on hover. */
export default function RowList({ rows }: { rows: Row[] }) {
  return (
    <ul className="border-t border-edge">
      {rows.map((row) => {
        const title = (
          <h3 className="big-title giant text-[clamp(2.2rem,4.3vw,4.4rem)] leading-[0.9]">{row.title}</h3>
        );
        return (
          <li key={row.title} className="border-b border-edge">
            {row.href ? (
              <Link href={row.href} className={`big-row group -mx-3 flex justify-between px-3 sm:-mx-4 sm:px-4 ${cell}`}>
                {title}
                <span className="flex items-center justify-between gap-6">
                  <span className="hidden max-w-sm text-ash sm:block transition-colors group-hover:text-black">{row.body}</span>
                  <ArrowUpRight aria-hidden="true" className="h-8 w-8 flex-shrink-0 text-orange transition-colors group-hover:text-black" />
                </span>
              </Link>
            ) : (
              <div className={cell}>
                {title}
                <p className="mt-2 max-w-md text-ash sm:mt-0">{row.body}</p>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
