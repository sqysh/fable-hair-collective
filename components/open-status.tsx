"use client";

import { useSalonStatus } from "@/lib/salon-clock";

// "Open now · until 6 PM", worked out in the visitor's browser so a cached page never goes stale.
// Renders nothing until then, so the server and first client render match.
export function OpenStatus({ className = "" }: { className?: string }) {
  const status = useSalonStatus();

  if (!status) return null;

  return (
    <p className={`inline-flex items-center gap-2 ${className}`}>
      <span
        aria-hidden
        className={`size-2 rounded-full ${status.open ? "bg-[#8fc06a]" : "bg-current opacity-50"}`}
      />
      {status.label}
    </p>
  );
}
