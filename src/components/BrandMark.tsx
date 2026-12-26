import React from "react";

interface BrandMarkProps {
  className?: string;
}

/**
 * Minimal geometric mark for Secret Alley: an open corridor / inbox slit
 * rendered in currentColor so it adapts automatically to light and dark themes.
 */
export function BrandMark({ className = "h-4 w-4" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="1.5"
        y="1.5"
        width="13"
        height="13"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M5.5 1.5V14.5M10.5 1.5V14.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
