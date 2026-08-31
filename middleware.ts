import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

// --- Blog CMS admin (unchanged from earlier build — DO NOT restructure) ---
const ADMIN_JWT_SECRET = new TextEncoder().encode(
  process.env.ADMIN_JWT_SECRET || "dev-only-insecure-secret-change-me"
);
const ADMIN_SESSION_COOKIE = "eljards_admin_session";

// --- Platform session (Build 01 — Foundation) ---
// Session primitives (lib/auth/session.ts) are ready for real login once
// Build 02 (Authentication) ships. Until then there's no way to obtain a
// session, so /portal is intentionally left ungated here — the Batch 05
// Customer Portal UI runs against demo data instead. Re-enable this gate
// (see handlePortal below, currently unused) once real accounts exist.
const AUTH_JWT_SECRET = new TextEncoder().encode(
  process.env.AUTH_JWT_SECRET || "dev-only-insecure-secret-change-me"
);
const SESSION_COOKIE = "eljards_session";

async function handleAdminCms(request: NextRequest): Promise<NextResponse | null> {
  const { pathname } = request.nextUrl;

  if (
    pathname === "/admin/login" ||
    pathname === "/api/admin/login" ||
    pathname === "/api/admin/logout"
  ) {
    return NextResponse.next();
  }

  const isProtectedPage = pathname.startsWith("/admin");
  const isProtectedApi = pathname.startsWith("/api/admin");
  if (!isProtectedPage && !isProtectedApi) return null;

  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  let valid = false;
  if (token) {
    try {
      await jwtVerify(token, ADMIN_JWT_SECRET);
      valid = true;
    } catch {
      valid = false;
    }
  }

  if (!valid) {
    if (isProtectedApi) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  return NextResponse.next();
}

export async function handlePortal(request: NextRequest): Promise<NextResponse | null> {
  const { pathname } = request.nextUrl;

  if (pathname === "/portal/login" || pathname === "/api/portal/login") {
    return NextResponse.next();
  }

  const isProtectedPage = pathname.startsWith("/portal");
  const isProtectedApi = pathname.startsWith("/api/portal");
  if (!isProtectedPage && !isProtectedApi) return null;

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  let valid = false;
  if (token) {
    try {
      await jwtVerify(token, AUTH_JWT_SECRET);
      valid = true;
    } catch {
      valid = false;
    }
  }

  if (!valid) {
    if (isProtectedApi) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.redirect(new URL("/portal/login", request.url));
  }

  return NextResponse.next();
}

export async function middleware(request: NextRequest) {
  const adminResult = await handleAdminCms(request);
  if (adminResult) return adminResult;

  // handlePortal(request) intentionally not called yet — see comment above
  // SESSION_COOKIE. /portal runs in demo mode (Batch 05) until Build 02
  // ships real customer accounts.

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*", "/portal/:path*", "/api/portal/:path*"],
};
