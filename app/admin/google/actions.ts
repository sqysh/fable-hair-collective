"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { getCurrentUser, isAdmin } from "@/lib/dal";
import { REVIEWS_TAG, syncReviews } from "@/lib/google-business";

export async function syncNow() {
  const user = await getCurrentUser();
  if (!user || !isAdmin(user.role)) throw new Error("Not allowed");

  try {
    await syncReviews();
  } catch {
    // Already saved on the connection; the page shows it
  }
  updateTag(REVIEWS_TAG);
  // Also clears any result left in the URL from connecting
  redirect("/admin/google");
}
