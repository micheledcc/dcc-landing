import Link from "next/link";
import { Logo } from "./Logo";
import { SiteNav } from "./SiteNav";

/**
 * Sticky site header shared by every public page. The navigation itself is a
 * small client component so it can mark the active page and run the mobile menu.
 */
export function SiteHeader() {
  return (
    <header className="dcc-header">
      <a className="dcc-skip" href="#main">
        Skip to content
      </a>
      <div className="dcc-container dcc-header__inner">
        <Link href="/" className="dcc-header__home" aria-label="Digital Collateral Corporation, home">
          <Logo />
        </Link>
        <SiteNav />
      </div>
    </header>
  );
}
