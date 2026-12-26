import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function proxy(request: NextRequest) {
  const token = await getToken({ req: request });
  const urlPathname = request.nextUrl.pathname;

  // Redirect to dashboard if the user is already authenticated
  if (
    token &&
    (urlPathname.startsWith("/sign-in") ||
      urlPathname.startsWith("/sign-up") ||
      urlPathname.startsWith("/verify") ||
      urlPathname === "/")
  ) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Redirect to sign-in if the user is not authenticated
  if (!token && urlPathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: ["/dashboard/:path*", "/sign-in", "/sign-up", "/", "/verify/:path*"],
};
