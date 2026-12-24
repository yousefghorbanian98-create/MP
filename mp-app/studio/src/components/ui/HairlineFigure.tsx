import { Terrain } from "@lucasmarkes/hairline/react";
import { useEffect, useState } from "react";

type Props = {
  className?: string;
  intensity?: number;
  label?: string;
};

/**
 * Visual signature for Vantage: an interactive isometric line figure.
 * Mounted only on the client to avoid SSR/jsdom surprises; renders a sized box
 * on the server so layout stays stable.
 */
export function HairlineFigure({ className, intensity = 0.4, label }: Props) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted || typeof IntersectionObserver === "undefined") {
    return <div className={className} aria-hidden="true" />;
  }
  return (
    <div
      className={className}
      style={{
        ["--hairline-plate" as string]: "var(--studio-bg, #04090c)",
        ["--hairline-hi" as string]: "var(--studio-text, #ebeff2)",
        ["--hairline-edge" as string]: "var(--studio-muted, #89949a)",
        ["--hairline-mid" as string]: "color-mix(in oklab, #89949a 55%, #04090c)",
        ["--hairline-lo" as string]: "var(--studio-rule, #20282c)",
        ["--hairline-stroke" as string]: "0.9",
      }}
    >
      <Terrain intensity={intensity} theme="dark" label={label ?? "Measured terrain model"} />
    </div>
  );
}

export default HairlineFigure;
