import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { decrypt } from "./lib/auth";

const protectedRoutes = ["/checkout", "/profile", "/orders"];

export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  
  // Check if path is protected
  const isProtected = protectedRoutes.some((route) => path.startsWith(route));

  if (isProtected) {
    const session = request.cookies.get("session")?.value;

    if (!session) {
      const url = new URL("/login", request.url);
      url.searchParams.set("returnUrl", path);
      return NextResponse.redirect(url);
    }

    try {
      await decrypt(session);
      return NextResponse.next();
    } catch (error) {
      const url = new URL("/login", request.url);
      url.searchParams.set("returnUrl", path);
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/checkout/:path*", "/profile/:path*", "/orders/:path*"],
};
