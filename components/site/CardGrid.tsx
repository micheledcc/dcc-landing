import type { ReactNode } from "react";

export interface Card {
  /** Bronze numeral or short label above the title */
  marker?: string;
  title: string;
  /** Optional: omit to show the title alone */
  body?: ReactNode;
}

interface CardGridProps {
  cards: Card[];
  columns?: 2 | 3 | 4;
  /** Heading level for card titles, so the outline stays correct */
  headingLevel?: "h3" | "h4";
}

/** Hairline grid of cells with shared rules, no gaps and no shadows. */
export function CardGrid({ cards, columns = 3, headingLevel = "h3" }: CardGridProps) {
  const Heading = headingLevel;
  return (
    <div className={`dcc-cards dcc-cards--${columns}`}>
      {cards.map((card) => (
        <div className="dcc-card" key={card.title}>
          {card.marker ? (
            <span className="dcc-num" aria-hidden="true">
              {card.marker}
            </span>
          ) : null}
          <Heading className="dcc-h3">{card.title}</Heading>
          {card.body ? <div className="dcc-card__body">{card.body}</div> : null}
        </div>
      ))}
    </div>
  );
}
