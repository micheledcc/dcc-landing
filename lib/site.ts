/**
 * Shared constants for the public DCC site: routes, navigation and contact.
 * Vocabulary used across the site:
 *   Lenders              = providers of warehouse credit
 *   Borrowers            = loan originators DCC would buy loans from
 *   Institutional Buyers = buyers of the proposed notes
 */

export const CONTACT_EMAIL = "contact@digitalcollateralcorporation.com";

/** Builds a mailto link to the public inbox, with an optional subject line. */
export function mailto(subject?: string): string {
  return subject
    ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`
    : `mailto:${CONTACT_EMAIL}`;
}

export interface SiteRoute {
  href: string;
  /** Navigation label */
  label: string;
  /** Who the page is for, shown as a small label beside the route */
  audience: string;
  /** One-line description used on entry points and in the mobile menu */
  description: string;
}

export const AUDIENCE_ROUTES: SiteRoute[] = [
  {
    href: "/lenders",
    label: "Lenders",
    audience: "Warehouse credit providers",
    description: "Deploy capital at scale across loans from many originators, through one facility.",
  },
  {
    href: "/borrowers",
    label: "Borrowers",
    audience: "Loan originators",
    description: "Explore a capital markets path for the loans you originate.",
  },
  {
    href: "/buy-side",
    label: "Institutional Buyers",
    audience: "Structured-credit investors",
    description:
      "Access uncorrelated credit secured by overcollateralised bitcoin loans.",
  },
];

export const ABOUT_ROUTE: SiteRoute = {
  href: "/about",
  label: "About",
  audience: "The company",
  description: "Why DCC exists, what it is building and where things stand.",
};

export const NAV_ROUTES: SiteRoute[] = [...AUDIENCE_ROUTES, ABOUT_ROUTE];

/** General contact lives on the homepage. */
export const CONTACT_HREF = "/#contact";

export const LEGAL_NOTICE =
  "This page describes infrastructure under development. It is informational only and is not an offer to sell, or a solicitation to buy, any security.";

export const CTA = {
  lenders: { label: "Discuss warehouse credit", subject: "DCC lender inquiry" },
  borrowers: { label: "Discuss your loan portfolio", subject: "DCC borrowing inquiry" },
  buySide: { label: "Request an institutional briefing", subject: "DCC institutional briefing" },
  general: { label: "Get in touch", subject: undefined },
} as const;
