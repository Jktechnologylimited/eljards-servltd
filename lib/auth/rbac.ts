// lib/auth/rbac.ts
// Small helpers for checking a session against the permission map.
// DB-backed role/permission lookups (for custom roles created via
// /admin/settings) land when Build 07/11 need them — for now this checks
// against the seeded DEFAULT_ROLES map, which covers every role in the
// Build 01 seed data.

import type { SessionPayload } from "./session";
import { DEFAULT_ROLES, ROLE_PERMISSIONS, type PermissionKey } from "./permissions";

export function hasPermission(
  session: SessionPayload | null,
  permission: PermissionKey
): boolean {
  if (!session) return false;
  if (session.userType === "admin" || session.roleKey === DEFAULT_ROLES.SUPER_ADMIN) {
    return true;
  }
  if (session.userType !== "staff" || !session.roleKey) return false;
  const granted = ROLE_PERMISSIONS[session.roleKey as Exclude<typeof session.roleKey, undefined>];
  return granted?.includes(permission) ?? false;
}

export function isStaffOrAdmin(session: SessionPayload | null): boolean {
  return session?.userType === "staff" || session?.userType === "admin";
}

export function isCustomer(session: SessionPayload | null): boolean {
  return session?.userType === "customer";
}
