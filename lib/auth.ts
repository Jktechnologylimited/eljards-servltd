// lib/auth.ts
// Simple single-admin authentication for the custom CMS.
// Configure via env vars: ADMIN_USERNAME, ADMIN_PASSWORD_HASH (bcrypt hash), ADMIN_JWT_SECRET
//
// Uses `jose` (not `jsonwebtoken`) because sessions are verified in
// middleware, which runs on the Edge runtime — jsonwebtoken relies on
// Node's crypto module and does not work there.

import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "eljards_admin_session";

const JWT_SECRET = new TextEncoder().encode(
  process.env.ADMIN_JWT_SECRET || "dev-only-insecure-secret-change-me"
);
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
// Default password hash corresponds to "changeme123" — override in production via env var.
const ADMIN_PASSWORD_HASH =
  process.env.ADMIN_PASSWORD_HASH ||
  "$2b$10$TifED.pGBBtstYb2H24aceb8P8osQ8iWUMSMuNT8ekzhvmuR3D4.6";

export function verifyCredentials(username: string, password: string): boolean {
  if (username !== ADMIN_USERNAME) return false;
  return bcrypt.compareSync(password, ADMIN_PASSWORD_HASH);
}

export async function createSessionToken(username: string): Promise<string> {
  return new SignJWT({ username })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(JWT_SECRET);
}

export async function verifySessionToken(token: string): Promise<{ username: string } | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as { username: string };
  } catch {
    return null;
  }
}

export async function getSession(): Promise<{ username: string } | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}
