import Link from "next/link";
import { CONTACT_HREF, LEGAL_NOTICE, NAV_ROUTES } from "@/lib/site";
import { Logo } from "./Logo";

/** Ink footer shared by every public page: wordmark, route links, legal notice. */
export function SiteFooter() {
  return (
    <footer className="dcc-footer dcc-dark">
      <div className="dcc-container dcc-footer__inner">
        <div className="dcc-footer__top">
          <Logo size="small" />
          <nav className="dcc-footer__nav" aria-label="Footer">
            {NAV_ROUTES.map((route) => (
              <Link key={route.href} href={route.href} className="dcc-footer__link">
                {route.label}
              </Link>
            ))}
            <Link href={CONTACT_HREF} className="dcc-footer__link">
              Contact
            </Link>
          </nav>
        </div>
        <p className="dcc-footer__legal">
          {LEGAL_NOTICE} &copy; 2026 Digital Collateral Corporation.
        </p>
      </div>
    </footer>
  );
}
