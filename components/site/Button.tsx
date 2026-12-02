import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonLinkProps {
  href: string;
  /** primary: solid ink. secondary: underlined text. on-dark: parchment on ink. */
  variant?: "primary" | "secondary" | "on-dark";
  children: ReactNode;
}

/** Square-cornered link styled as a button. Internal routes use next/link. */
export function ButtonLink({ href, variant = "primary", children }: ButtonLinkProps) {
  const className =
    variant === "secondary"
      ? "dcc-btn dcc-btn--secondary"
      : variant === "on-dark"
        ? "dcc-btn dcc-btn--on-dark"
        : "dcc-btn";
  const isInternal = href.startsWith("/");
  if (isInternal) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
