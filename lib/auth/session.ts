// lib/auth/session.ts
// Platform-wide session handling for Build 01. Full registration/login
// UI lands in Build 02 — this just establishes the primitives so that
// build (and the /portal and /admin shells added in this build) have
// something real to sit on.
//
// Uses `jose`, not `jsonwebtoken`, because sessions are verified in
// middleware (Edge runtime), where Node's crypto module isn't available.

import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import type { DefaultRoleKey } from "./permissions";

export const SESSION_COOKIE = "eljards_session";

const JWT_SECRET = new TextEncoder().encode(
  process.env.AUTH_JWT_SECRET || "dev-only-insecure-secret-change-me"
);

export interface SessionPayload {
  userId: string;
  email: string;
  fullName: string;
  userType: "customer" | "staff" | "admin";
  roleKey?: DefaultRoleKey; // present for staff/admin
  [key: string]: unknown;
}

export async function createSessionToken(payload: SessionPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(JWT_SECRET);
}

export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as unknown as SessionPayload;
  } catch {
    return null;
  }
}

export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export async function setSessionCookie(token: string) {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, "", { path: "/", maxAge: 0 });
}
