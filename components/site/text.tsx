import { Fragment, type ReactNode } from "react";

/** Keeps hyphenated words such as "Bitcoin-backed" on one line in headlines. */
export function keepHyphenated(text: string): ReactNode {
  return text.split(" ").map((word, index) => (
    <Fragment key={index}>
      {index > 0 ? " " : null}
      {word.includes("-") ? <span className="dcc-nowrap">{word}</span> : word}
    </Fragment>
  ));
}
