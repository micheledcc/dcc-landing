interface LogoProps {
  /** Compact 28px variant used in the footer */
  size?: "default" | "small";
}

/**
 * The existing DCC wordmark: a hairline-bordered square containing "DCC",
 * beside the letterspaced company name. Drawn in text, so no image asset.
 */
export function Logo({ size = "default" }: LogoProps) {
  return (
    <span className={size === "small" ? "dcc-logo dcc-logo--small" : "dcc-logo"}>
      <span className="dcc-logo__mark" aria-hidden="true">
        DCC
      </span>
      <span className="dcc-logo__word">Digital&nbsp;Collateral&nbsp;Corporation</span>
    </span>
  );
}
