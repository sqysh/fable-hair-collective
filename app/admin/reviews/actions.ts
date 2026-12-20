"use server";

import { refresh, updateTag } from "next/cache";
import { getCurrentUser, isAdmin } from "@/lib/dal";
import { deleteReply, REVIEWS_TAG, saveReply } from "@/lib/google-business";

export type ReplyState = { error?: string; message?: string };

// Bound to one review; the form's submit button decides between saving and deleting
export async function replyAction(
  reviewId: string,
  _previous: ReplyState,
  formData: FormData,
): Promise<ReplyState> {
  const user = await getCurrentUser();
  if (!user || !isAdmin(user.role)) return { error: "Not allowed." };

  const intent = formData.get("intent");
  const comment = String(formData.get("comment") ?? "").trim();

  try {
    if (intent === "delete") {
      await deleteReply(reviewId);
    } else {
      if (!comment) return { error: "Write a reply first." };
      await saveReply(reviewId, comment);
    }
  } catch (error) {
    return {
      error:
        error instanceof Error ? error.message : "Google didn't accept that.",
    };
  }

  updateTag(REVIEWS_TAG);
  refresh();
  return {
    message: intent === "delete" ? "Reply deleted." : "Reply posted to Google.",
  };
}
