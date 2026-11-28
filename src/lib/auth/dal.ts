import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, readSessionToken } from "./session";

// cache(): dalam satu permintaan, cookie hanya diperiksa sekali
export const getSession = cache(async () => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return readSessionToken(token);
});

export async function verifySession() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return session;
}