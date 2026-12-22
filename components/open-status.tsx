"use client";

import { useEffect, useState } from "react";
import { openStatus } from "@/lib/hours";

// "Open now · until 6 PM", worked out in the visitor's browser so a cached page never goes stale.
// Renders nothing until then, so the server and first client render match.
export function OpenStatus({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState<ReturnType<typeof openStatus>>(null);

  useEffect(() => {
    const update = () => setStatus(openStatus(new Date()));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);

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
