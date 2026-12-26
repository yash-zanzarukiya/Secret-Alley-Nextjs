import { ImageResponse } from "next/og";

export const OG_SIZE = {
  width: 1200,
  height: 630,
};

export const OG_CONTENT_TYPE = "image/png";

interface OgCardOptions {
  headlineLines: string[];
  subtitle: string;
  headlineSize?: number;
}

/**
 * Shared 1200x630 social card following vercel.com/design.md fixed graphics rules:
 * solid neutral background, 64px outer margins, standalone mark top-left,
 * tight balanced display headline, and zero gradients or decoration.
 */
export function renderOgCard({
  headlineLines,
  subtitle,
  headlineSize = 86,
}: OgCardOptions) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#000000",
          color: "#EDEDED",
          padding: 64,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Top-left standalone brand mark */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <svg
            width="64"
            height="64"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#EDEDED"
              d="M16 1.75C7.6 1.75 1 7.9 1 15.6c0 2.94.94 5.65 2.6 7.9-.5 1-1.54 2.41-2.15 3.36C.37 28.61 1.99 30.53 4 30.03c1.85-.46 3.48-1.26 4.91-2.12a16 16 0 0 0 7.09 1.54c8.33 0 15-6.12 15-13.85S24.33 1.75 16 1.75Z"
            />
            <ellipse cx="11.75" cy="14.4" rx="1.8" ry="2.8" fill="#000000" />
            <ellipse cx="20.25" cy="14.4" rx="1.8" ry="2.8" fill="#000000" />
          </svg>
        </div>

        {/* Bottom-left message block */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: headlineSize,
              lineHeight: 1.0,
              letterSpacing: "-0.055em",
              color: "#EDEDED",
            }}
          >
            {headlineLines.map((line) => (
              <div key={line} style={{ display: "flex" }}>
                {line}
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 32,
              lineHeight: 1.3,
              letterSpacing: "-0.02em",
              color: "#A1A1A1",
            }}
          >
            {subtitle}
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
    }
  );
}
