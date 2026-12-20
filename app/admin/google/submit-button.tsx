"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";

export function SubmitButton({
  children,
  pendingLabel,
}: {
  children: ReactNode;
  pendingLabel: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="border-border hover:bg-surface rounded-md border px-4 py-2 text-sm font-medium disabled:opacity-60"
    >
      {pending ? pendingLabel : children}
    </button>
  );
}
