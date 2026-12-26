import type { ReactNode } from "react";

type SectionHeaderProps = { title: ReactNode; children?: ReactNode; className?: string };

export default function SectionHeader({ title, children, className = "" }: SectionHeaderProps) {
  return (
    <div className={className}>
      <h2 className="head" data-rise>
        {title}
      </h2>
      {children ? <p className="mt-6 max-w-lg text-lead text-ash">{children}</p> : null}
    </div>
  );
}
