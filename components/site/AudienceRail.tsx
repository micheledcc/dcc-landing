import Link from "next/link";
import { AUDIENCE_ROUTES } from "@/lib/site";

interface AudienceRailProps {
  /** Accessible name for the group of links */
  label?: string;
  /** Smaller type for use lower on a page */
  compact?: boolean;
}

/**
 * The three audience entry points. Each cell is one link: who it is for, the
 * route label and a one-line description. Stacks into rows under 900px.
 */
export function AudienceRail({ label = "Choose your route", compact }: AudienceRailProps) {
  return (
    <nav className={compact ? "dcc-rail dcc-rail--compact" : "dcc-rail"} aria-label={label}>
      {AUDIENCE_ROUTES.map((route, index) => (
        <Link href={route.href} className="dcc-rail__item" key={route.href}>
          <span className="dcc-rail__meta">
            <span className="dcc-num" aria-hidden="true">
              0{index + 1}
            </span>
            <span className="dcc-rail__audience">{route.audience}</span>
          </span>
          <span className="dcc-rail__label">
            {route.label}
            <span className="dcc-rail__arrow" aria-hidden="true">
              &rarr;
            </span>
          </span>
          <span className="dcc-rail__desc">{route.description}</span>
        </Link>
      ))}
    </nav>
  );
}
