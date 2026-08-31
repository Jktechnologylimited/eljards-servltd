// lib/db/seed.ts
// Seeds the roles + permissions tables from lib/auth/permissions.ts.
// Run with: npx tsx lib/db/seed.ts  (requires DATABASE_URL to be set)

import { getDb } from "./index";
import { roles, permissions, rolePermissions } from "./schema";
import { PERMISSIONS, DEFAULT_ROLES, ROLE_PERMISSIONS } from "../auth/permissions";
import { eq } from "drizzle-orm";

const ROLE_LABELS: Record<string, string> = {
  [DEFAULT_ROLES.SUPER_ADMIN]: "Super Administrator",
  [DEFAULT_ROLES.ADMINISTRATOR]: "Administrator",
  [DEFAULT_ROLES.SALES_EXECUTIVE]: "Sales Executive",
  [DEFAULT_ROLES.TECHNICIAN]: "Technician",
  [DEFAULT_ROLES.CUSTOMER_SUPPORT]: "Customer Support",
  [DEFAULT_ROLES.ACCOUNTANT]: "Accountant",
  [DEFAULT_ROLES.PROJECT_MANAGER]: "Project Manager",
  [DEFAULT_ROLES.VIEWER]: "Viewer",
};

async function seed() {
  const db = getDb();

  console.log("Seeding permissions...");
  for (const key of Object.values(PERMISSIONS)) {
    await db.insert(permissions).values({ key }).onConflictDoNothing();
  }

  console.log("Seeding roles...");
  for (const [key, name] of Object.entries(ROLE_LABELS)) {
    await db.insert(roles).values({ key, name }).onConflictDoNothing();
  }

  console.log("Linking role permissions...");
  const allRoles = await db.select().from(roles);
  const allPermissions = await db.select().from(permissions);
  const permByKey = new Map(allPermissions.map((p) => [p.key, p.id]));

  for (const role of allRoles) {
    if (role.key === DEFAULT_ROLES.SUPER_ADMIN) continue; // implicit, not stored
    const granted = ROLE_PERMISSIONS[role.key as keyof typeof ROLE_PERMISSIONS] ?? [];
    for (const permKey of granted) {
      const permissionId = permByKey.get(permKey);
      if (!permissionId) continue;
      await db
        .insert(rolePermissions)
        .values({ roleId: role.id, permissionId })
        .onConflictDoNothing();
    }
  }

  console.log("Done.");
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
