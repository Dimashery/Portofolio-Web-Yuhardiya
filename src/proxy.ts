import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, readSessionToken } from "@/lib/auth/session";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const session = await readSessionToken(
    request.cookies.get(SESSION_COOKIE)?.value,
  );
  const isLoginPage = pathname === "/admin/login";

  // Belum login dan bukan di halaman login → tendang ke login
  if (!session && !isLoginPage) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  // Sudah login tapi membuka halaman login → arahkan ke dashboard
  if (session && isLoginPage) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

// Hanya berjalan untuk URL yang berawalan /admin
export const config = {
  matcher: ["/admin/:path*"],
};