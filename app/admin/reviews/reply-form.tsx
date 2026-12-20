"use client";

import { useActionState } from "react";
import { replyAction, type ReplyState } from "./actions";

export function ReplyForm({
  reviewId,
  reply,
}: {
  reviewId: string;
  reply: string | null;
}) {
  const [state, formAction, pending] = useActionState<ReplyState, FormData>(
    replyAction.bind(null, reviewId),
    {},
  );

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <label className="sr-only" htmlFor={`reply-${reviewId}`}>
        Reply
      </label>
      <textarea
        id={`reply-${reviewId}`}
        name="comment"
        defaultValue={reply ?? ""}
        rows={3}
        maxLength={4000}
        placeholder="Write a public reply…"
        className="border-border bg-background focus:border-accent w-full rounded-md border px-3 py-2 text-sm focus:outline-none"
      />
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          name="intent"
          value="save"
          disabled={pending}
          className="bg-accent text-accent-contrast rounded-md px-4 py-2 text-sm font-medium hover:opacity-90 disabled:opacity-60"
        >
          {pending ? "Saving…" : reply ? "Update reply" : "Post reply"}
        </button>
        {reply && (
          <button
            type="submit"
            name="intent"
            value="delete"
            disabled={pending}
            className="border-border hover:bg-background rounded-md border px-4 py-2 text-sm font-medium disabled:opacity-60"
          >
            Delete reply
          </button>
        )}
        <p
          aria-live="polite"
          className={`text-sm ${state.error ? "text-red-600 dark:text-red-400" : "text-muted"}`}
        >
          {state.error ?? state.message}
        </p>
      </div>
    </form>
  );
}
