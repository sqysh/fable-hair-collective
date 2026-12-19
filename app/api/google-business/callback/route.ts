import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { getCurrentUser, isAdmin } from "@/lib/dal";
import { CALLBACK_PATH, connectGoogle, REVIEWS_TAG, STATE_COOKIE } from "@/lib/google-business";

// Google sends the admin back here after the consent screen
export async function GET(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user || !isAdmin(user.role)) return new NextResponse("Forbidden", { status: 403 });

  const { searchParams, origin } = request.nextUrl;
  const expectedState = request.cookies.get(STATE_COOKIE)?.value;

  // Back to the admin page with a one-line result
  const finish = (result: { connected: string } | { error: string }) => {
    const response = NextResponse.redirect(new URL(`/admin/google?${new URLSearchParams(result)}`, origin));
    response.cookies.delete({ name: STATE_COOKIE, path: "/api/google-business" });
    return response;
  };

  if (searchParams.get("error")) return finish({ error: "Google sign-in was cancelled." });
  const code = searchParams.get("code");
  if (!code || !expectedState || searchParams.get("state") !== expectedState) {
    return finish({ error: "That connection attempt expired. Try again." });
  }

  try {
    const synced = await connectGoogle(code, new URL(CALLBACK_PATH, origin).toString());
    revalidateTag(REVIEWS_TAG, { expire: 0 });
    return finish({ connected: String(synced?.count ?? 0) });
  } catch (error) {
    return finish({ error: error instanceof Error ? error.message : "Couldn't connect to Google." });
  }
}
