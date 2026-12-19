import { handleSchedule } from "@vercel/schedules";
import { revalidateTag } from "next/cache";
import { REVIEWS_TAG, syncReviews } from "@/lib/google-business";

// Daily review sync. Private: only Vercel's scheduler can call it (see vercel.json).
export const POST = handleSchedule(async () => {
  const result = await syncReviews();
  if (result) revalidateTag(REVIEWS_TAG, "max");
});
