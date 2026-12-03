"use client";

import { useRef, useState, type ReactNode } from "react";
import { CONTACT_EMAIL, mailto } from "@/lib/site";

interface EmailButtonProps {
  /** Pre-filled email subject. Omit for general contact. */
  subject?: string;
  /** primary: solid ink on parchment. on-dark: parchment on the ink band. */
  variant?: "primary" | "on-dark";
  /** Show the address with a Copy control under the button */
  showAddress?: boolean;
  /** Trailing arrow on the button */
  arrow?: boolean;
  children: ReactNode;
}

type Status = "idle" | "copied" | "selected" | "manual";

/**
 * Email call to action. The button is a mailto link, which only does something
 * when the visitor has a mail app set up; many people only use webmail, and for
 * them a bare mailto link appears to do nothing. So a click also copies the
 * address to the clipboard and says so, and the address stays visible with its
 * own Copy control. If the clipboard is unavailable, the address is selected
 * so it can be copied by hand.
 */
export function EmailButton({
  subject,
  variant = "primary",
  showAddress = true,
  arrow,
  children,
}: EmailButtonProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [fromButton, setFromButton] = useState(false);
  const addressRef = useRef<HTMLSpanElement>(null);

  const copy = async (viaButton: boolean) => {
    setFromButton(viaButton);
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setStatus("copied");
    } catch {
      const node = addressRef.current;
      const selection = window.getSelection();
      if (node && selection) {
        const range = document.createRange();
        range.selectNodeContents(node);
        selection.removeAllRanges();
        selection.addRange(range);
        setStatus("selected");
      } else {
        setStatus("manual");
      }
    }
  };

  const message =
    status === "copied"
      ? fromButton
        ? `Address copied. If no email window opened, paste ${CONTACT_EMAIL} into a new message.`
        : "Address copied."
      : status === "selected"
        ? "The address is selected. Press Ctrl+C (⌘C on a Mac) to copy it."
        : status === "manual"
          ? `If no email window opened, write to ${CONTACT_EMAIL}.`
          : "";

  return (
    <div className="dcc-email">
      <a
        href={mailto(subject)}
        className={variant === "on-dark" ? "dcc-btn dcc-btn--on-dark" : "dcc-btn"}
        // Do not prevent the default: the mailto link still opens a mail app if there is one.
        onClick={() => void copy(true)}
      >
        {children}
        {arrow ? <span aria-hidden="true"> &rarr;</span> : null}
      </a>
      <div className="dcc-email__meta">
        {showAddress ? (
          <p className="dcc-email__line">
            <span ref={addressRef} className="dcc-email__address">
              {CONTACT_EMAIL}
            </span>
            <button type="button" className="dcc-email__copy" onClick={() => void copy(false)}>
              {status === "copied" && !fromButton ? "Copied" : "Copy"}
            </button>
          </p>
        ) : null}
        <p className="dcc-email__status" role="status">
          {message}
        </p>
      </div>
    </div>
  );
}
