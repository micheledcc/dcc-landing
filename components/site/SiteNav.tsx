"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACT_EMAIL, CONTACT_HREF, NAV_ROUTES } from "@/lib/site";

const MENU_ID = "dcc-mobile-menu";

/**
 * Primary navigation. Desktop shows the links inline; under 900px they move
 * into a menu opened by the Menu button. The only client JavaScript on the
 * public site lives here: active-page marking and the menu toggle.
 */
export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the menu after navigating and when Escape is pressed.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isCurrent = (href: string) => pathname === href;
  const current = NAV_ROUTES.find((route) => isCurrent(route.href));

  return (
    <>
      {/* Under 900px the header names the current page beside the mark. */}
      {current ? <span className="dcc-header__current">{current.label}</span> : null}

      <nav className="dcc-nav" aria-label="Primary">
        {NAV_ROUTES.map((route) => (
          <Link
            key={route.href}
            href={route.href}
            className="dcc-nav__link"
            aria-current={isCurrent(route.href) ? "page" : undefined}
          >
            {route.label}
          </Link>
        ))}
        <Link href={CONTACT_HREF} className="dcc-btn dcc-btn--sm">
          Contact
        </Link>
      </nav>

      <button
        type="button"
        className="dcc-menu-btn"
        aria-expanded={open}
        aria-controls={MENU_ID}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
      </button>

      <div id={MENU_ID} className="dcc-mobile-menu" hidden={!open}>
        <nav className="dcc-container" aria-label="Menu">
          <ul className="dcc-mobile-menu__list">
            {NAV_ROUTES.map((route) => (
              <li key={route.href}>
                <Link
                  href={route.href}
                  className="dcc-mobile-menu__link"
                  aria-current={isCurrent(route.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span className="dcc-mobile-menu__label">{route.label}</span>
                  <span className="dcc-mobile-menu__desc">{route.audience}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={CONTACT_HREF}
                className="dcc-mobile-menu__link"
                onClick={() => setOpen(false)}
              >
                <span className="dcc-mobile-menu__label">Contact</span>
                <span className="dcc-mobile-menu__desc">{CONTACT_EMAIL}</span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}
