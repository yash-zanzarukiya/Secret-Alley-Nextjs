import React, { useId } from "react";

interface BrandMarkProps {
  className?: string;
}

/**
 * Secret Alley bubble mark sourced from public/bubble-black.svg and
 * public/bubble-white.svg. Uses an SVG mask cutout so the eyes stay
 * transparent over any light or dark surface.
 */
export function BrandMark({ className = "h-5 w-5" }: BrandMarkProps) {
  const maskId = useId();

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <mask id={maskId}>
          <rect x="0" y="0" width="32" height="32" fill="white" />
          <ellipse cx="11.75" cy="14.4" rx="1.8" ry="2.8" fill="black" />
          <ellipse cx="20.25" cy="14.4" rx="1.8" ry="2.8" fill="black" />
        </mask>
      </defs>
      <path
        fill="currentColor"
        mask={`url(#${maskId})`}
        d="M16 1.75C7.6 1.75 1 7.9 1 15.6c0 2.94.94 5.65 2.6 7.9-.5 1-1.54 2.41-2.15 3.36C.37 28.61 1.99 30.53 4 30.03c1.85-.46 3.48-1.26 4.91-2.12a16 16 0 0 0 7.09 1.54c8.33 0 15-6.12 15-13.85S24.33 1.75 16 1.75Z"
      />
    </svg>
  );
}
