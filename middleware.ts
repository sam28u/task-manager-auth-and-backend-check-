import { NextResponse, NextRequest } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  const { pathname } = req.nextUrl;

  const isProtectedRoute = 
    pathname.startsWith("/dashboard") || 
    pathname.startsWith("/api/v1/protected") || 
    pathname === "/api/v1/auth/me"; 

  if (isProtectedRoute) {
    if (!token) {
      if (pathname.startsWith("/api/v1/")) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      return NextResponse.redirect(new URL("/auth/login", req.url));
    }

    try {
      const secretKey = process.env.JWT_SECRET;
      if (!secretKey) throw new Error("JWT_SECRET is not defined");

      const secret = new TextEncoder().encode(secretKey);
      const { payload } = await jwtVerify(token, secret);

      const requestHeaders = new Headers(req.headers);
      requestHeaders.set("x-user-id", payload.id as string);
      requestHeaders.set("x-user-role", payload.role as string);

      return NextResponse.next({
        request: {
          headers: requestHeaders,
        },
      });
    } catch (e) {
      console.error("Middleware Auth Error:", e);
      if (pathname.startsWith("/api/v1/")) {
        return NextResponse.json({ error: "Invalid Token" }, { status: 401 });
      }
      return NextResponse.redirect(new URL("/auth/login", req.url));
    }
  }
}

export const config = {
  matcher: [
    "/dashboard/:path*", 
    "/api/v1/protected/:path*", 
    "/api/v1/auth/me"
  ],
};