import "server-only";
import { auth } from "@/auth";
import type { Role } from "@/generated/prisma/client";

// Every auth check goes through here so pages and actions agree on the rules.
// Reads the session cookie, so pages calling it must sit behind <Suspense>.

export async function getCurrentUser() {
  const session = await auth();
  return session?.user ?? null;
}

export function isAdmin(role: Role) {
  return role === "SUPER" || role === "ADMIN";
}
