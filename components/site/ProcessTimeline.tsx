import type { CSSProperties } from "react";

export interface TimelineStep {
  title: string;
  description: string;
}

interface ProcessTimelineProps {
  steps: TimelineStep[];
  label: string;
}

/**
 * Dot-on-rule process timeline from the existing homepage: one column per step
 * on desktop, three under 900px and two under 600px.
 */
export function ProcessTimeline({ steps, label }: ProcessTimelineProps) {
  return (
    <ol
      className="dcc-timeline"
      aria-label={label}
      style={{ "--dcc-steps": steps.length } as CSSProperties}
    >
      {steps.map((step, index) => (
        <li className="dcc-timeline__step" key={step.title}>
          <span className="dcc-num">0{index + 1}</span>
          <h3 className="dcc-timeline__title">{step.title}</h3>
          <p className="dcc-timeline__desc">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}
