import React from "react";

export default function SuggestMessageLoading() {
  return (
    <div
      className="flex h-12 w-full items-center border-b border-border px-1 last:border-b-0"
      aria-hidden="true"
    >
      <div className="h-3.5 w-3/5 animate-pulse rounded bg-border" />
    </div>
  );
}
