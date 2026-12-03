/**
 * Shared constants for the public DCC site: routes, navigation and contact.
 * Vocabulary used across the site:
 *   Lenders              = providers of warehouse credit
 *   Originators          = firms that make Bitcoin-backed loans, which DCC buys
 *   Institutional Buyers = buyers of the notes backed by pooled loans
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
    href: "/originators",
    label: "Originators",
    audience: "Firms lending against bitcoin",
    description: "Sell eligible loans to DCC and free your balance sheet to keep lending.",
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
  originators: { label: "Discuss selling your loans", subject: "DCC originator inquiry" },
  buySide: { label: "Request an institutional briefing", subject: "DCC institutional briefing" },
  general: { label: "Get in touch", subject: undefined },
} as const;
