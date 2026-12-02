import type { ReactNode } from "react";

const ROMAN = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii"];

export interface RuledRow {
  term: string;
  /** Optional: omit to list the term alone */
  description?: ReactNode;
}

interface RuledPanelProps {
  /** Mono label above the rows */
  title: string;
  rows: RuledRow[];
  /** Wider term column for longer labels */
  wide?: boolean;
}

/**
 * Hairline-ruled panel under a solid ink rule. Each row carries a bronze roman
 * numeral, a term and a plain-language description. Rendered as a description
 * list so the term and its text stay paired for assistive technology.
 */
export function RuledPanel({ title, rows, wide }: RuledPanelProps) {
  return (
    <div className={wide ? "dcc-panel dcc-panel--wide" : "dcc-panel"}>
      <p className="dcc-kicker dcc-panel__title">{title}</p>
      <dl className="dcc-panel__rows">
        {rows.map((row, index) => (
          <div className="dcc-panel__row" key={row.term}>
            <dt className="dcc-panel__term">
              <span className="dcc-num" aria-hidden="true">
                {ROMAN[index]}
              </span>
              <span>{row.term}</span>
            </dt>
            {row.description ? <dd className="dcc-panel__desc">{row.description}</dd> : null}
          </div>
        ))}
      </dl>
    </div>
  );
}
