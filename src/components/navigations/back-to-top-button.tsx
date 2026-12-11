"use client";

import { ArrowUp } from "lucide-react";

export default function BackToTopButton() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, left: 0, behavior: "smooth" })}
      className="inline-flex w-fit items-center gap-2 rounded-lg border border-pioneer-border bg-card px-4 py-2 text-xs font-semibold text-pioneer-heading shadow-sm transition-colors duration-200 hover:border-primary hover:text-pioneer-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      Back to top
      <ArrowUp className="size-3.5" aria-hidden="true" />
    </button>
  );
}