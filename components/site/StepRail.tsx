import { Fragment } from "react";

export interface HandoffStep {
  /** Who acts at this stage */
  actor: string;
  title: string;
  body?: string;
  /** What is shared or what the stage is subject to */
  footnote?: string;
  /** Draws the card with a dashed rule to mark a possible, not agreed, stage */
  proposed?: boolean;
}

interface StepRailProps {
  steps: HandoffStep[];
  /** Accessible name for the diagram */
  label: string;
}

/**
 * Handoff diagram: cards joined by arrows, read left to right on desktop and
 * top to bottom under 900px. Built from real text in an ordered list, so the
 * sequence is available without the visual arrows.
 */
export function StepRail({ steps, label }: StepRailProps) {
  return (
    <ol className="dcc-steps" aria-label={label}>
      {steps.map((step, index) => (
        <Fragment key={step.title}>
          {index > 0 ? (
            <li className="dcc-steps__arrow" aria-hidden="true">
              <span className="dcc-arrow" />
            </li>
          ) : null}
          <li className={step.proposed ? "dcc-step dcc-step--proposed" : "dcc-step"}>
            <div className="dcc-step__head">
              <span className="dcc-num">0{index + 1}</span>
              <span className="dcc-mono">{step.actor}</span>
            </div>
            <h3 className="dcc-step__title">{step.title}</h3>
            {step.body ? <p className="dcc-step__body">{step.body}</p> : null}
            {step.footnote ? <p className="dcc-mono dcc-step__foot">{step.footnote}</p> : null}
          </li>
        </Fragment>
      ))}
    </ol>
  );
}
