import type { ReactNode } from "react";
import { Kicker } from "./Section";
import { keepHyphenated } from "./text";

interface HeroProps {
  kicker: string;
  title: string;
  /** Use for long headlines so they hold two lines on desktop */
  long?: boolean;
  /** Lede, supporting text and call to action */
  children: ReactNode;
  /** Right-hand column: a ruled panel or page index */
  aside?: ReactNode;
  /** Full-width content under the hero copy, for example the audience links */
  below?: ReactNode;
}

/** Page opener: kicker, Spectral headline, lede and one primary action. */
export function Hero({ kicker, title, long, children, aside, below }: HeroProps) {
  return (
    <section className="dcc-hero">
      <div className="dcc-container">
        <Kicker hero>{kicker}</Kicker>
        <h1 className={long ? "dcc-h1 dcc-h1--long" : "dcc-h1"}>{keepHyphenated(title)}</h1>
        {aside ? (
          <div className="dcc-hero__grid">
            <div className="dcc-hero__copy">{children}</div>
            <div className="dcc-hero__aside">{aside}</div>
          </div>
        ) : (
          <div className="dcc-hero__copy dcc-hero__copy--solo">{children}</div>
        )}
        {below}
      </div>
    </section>
  );
}

interface HeroActionProps {
  children: ReactNode;
  /** Small line under the button saying what the action does */
  note?: string;
}

/** The hero's single primary action with its explanatory line. */
export function HeroAction({ children, note }: HeroActionProps) {
  return (
    <div className="dcc-hero__action">
      {children}
      {note ? <p className="dcc-mono">{note}</p> : null}
    </div>
  );
}
