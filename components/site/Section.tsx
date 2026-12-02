import type { ReactNode } from "react";
import { keepHyphenated } from "./text";

interface KickerProps {
  children: ReactNode;
  /** Wider letterspacing used above the page headline */
  hero?: boolean;
}

/** Bronze mono label that opens a section, for example "01 — The review". */
export function Kicker({ children, hero }: KickerProps) {
  return <p className={hero ? "dcc-kicker dcc-kicker--hero" : "dcc-kicker"}>{children}</p>;
}

interface SectionProps {
  id?: string;
  /** parchment (default), darker parchment, or ink */
  tone?: "default" | "alt" | "dark";
  children: ReactNode;
}

/** Full-width band with the 1160px container inside. */
export function Section({ id, tone = "default", children }: SectionProps) {
  const toneClass =
    tone === "alt" ? " dcc-section--alt" : tone === "dark" ? " dcc-section--dark dcc-dark" : "";
  return (
    <section id={id} className={`dcc-section${toneClass}`}>
      <div className="dcc-container">{children}</div>
    </section>
  );
}

interface SectionHeaderProps {
  kicker: string;
  title: string;
  /** Optional short paragraph set to the right of the headline on desktop */
  aside?: ReactNode;
}

/** Kicker and Spectral headline, optionally with a narrow lede to the right. */
export function SectionHeader({ kicker, title, aside }: SectionHeaderProps) {
  return (
    <div className={aside ? "dcc-section-header dcc-section-header--split" : "dcc-section-header"}>
      <div>
        <Kicker>{kicker}</Kicker>
        <h2 className="dcc-h2">{keepHyphenated(title)}</h2>
      </div>
      {aside ? <p className="dcc-section-header__aside">{aside}</p> : null}
    </div>
  );
}

interface SplitProps {
  left: ReactNode;
  right: ReactNode;
}

/** Two-column editorial layout: narrow heading column, wider content column. */
export function Split({ left, right }: SplitProps) {
  return (
    <div className="dcc-split">
      <div className="dcc-split__left">{left}</div>
      <div className="dcc-split__right">{right}</div>
    </div>
  );
}
