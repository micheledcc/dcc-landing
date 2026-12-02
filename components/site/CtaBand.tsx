import type { ReactNode } from "react";
import { CONTACT_EMAIL, mailto } from "@/lib/site";
import { Kicker } from "./Section";

interface CtaBandProps {
  id?: string;
  kicker: string;
  title: string;
  /** Short text beside the action. Keep it to what the email does. */
  children: ReactNode;
  /** Button label */
  action: string;
  /** Pre-filled email subject. Omit for general contact. */
  subject?: string;
}

/**
 * Closing ink band with the page's single call to action. Every action on the
 * public site is an email to the public inbox; there are no forms.
 */
export function CtaBand({ id, kicker, title, children, action, subject }: CtaBandProps) {
  return (
    <section id={id} className="dcc-section dcc-section--dark dcc-dark dcc-band">
      <div className="dcc-container dcc-band__grid">
        <div className="dcc-band__copy">
          <Kicker>{kicker}</Kicker>
          <h2 className="dcc-display">{title}</h2>
          <p className="dcc-band__text">{children}</p>
        </div>
        <div className="dcc-band__action">
          <a href={mailto(subject)} className="dcc-btn dcc-btn--on-dark">
            {action} <span aria-hidden="true">&rarr;</span>
          </a>
          <p className="dcc-band__email">{CONTACT_EMAIL}</p>
        </div>
      </div>
    </section>
  );
}
