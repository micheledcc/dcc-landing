import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import "./site.css";

/**
 * Layout for the public marketing routes: /, /lenders, /originators, /buy-side
 * and /about. The (site) folder is a route group, so it adds no URL segment
 * and leaves /dashboard, /login, /room and /view untouched.
 *
 * Fonts are loaded by the root layout (app/layout.tsx), which already links
 * Spectral, IBM Plex Sans and IBM Plex Mono.
 */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="dcc-site">
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  );
}
