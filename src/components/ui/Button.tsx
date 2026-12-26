import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "black" | "outline-black";

const base =
  "inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full px-7 py-3 text-center text-base font-bold leading-tight no-underline transition-colors duration-200 will-change-transform disabled:cursor-not-allowed disabled:opacity-40";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-orange text-black hover:bg-bone",
  secondary: "border-2 border-bone/40 text-bone hover:border-bone hover:bg-bone hover:text-black",
  black: "bg-black text-bone hover:bg-bone hover:text-black",
  "outline-black": "border-2 border-black text-black hover:bg-black hover:text-bone",
};

export function buttonClass(variant: ButtonVariant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

type ButtonLinkProps = {
  href: string;
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
};

/** Link styled as a button. Leaves the site in a new tab for external links. */
export default function ButtonLink({ href, variant, className, children }: ButtonLinkProps) {
  const classes = buttonClass(variant, className);

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes} data-magnetic>
        {children}
      </Link>
    );
  }

  const isExternal = /^https?:\/\//i.test(href);
  return (
    <a
      href={href}
      className={classes}
      data-magnetic
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}
