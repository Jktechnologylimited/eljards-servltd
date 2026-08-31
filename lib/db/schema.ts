// lib/db/schema.ts
// BUILD 01 — Platform Foundation schema.
// Only the core User/Customer/Staff/Role/Permission relationships live
// here. Business-module tables (products, quotes, projects, EV vehicles,
// charging stations, tickets, etc.) are added in their own builds
// (04, 05, 07, 09...) so this stays the stable spine everything else
// hangs off of, per the ELJARDS platform architecture.

import {
  pgTable,
  pgEnum,
  uuid,
  varchar,
  text,
  timestamp,
  boolean,
  primaryKey,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// ---------------------------------------------------------------------------
// Enums
// ---------------------------------------------------------------------------

// Who a user fundamentally is. Staff roles (sales/technician/etc.) are a
// separate, finer-grained concept modeled in `roles`/`staffRoles` below —
// userType just decides which portal (customer vs staff/admin) they land in.
export const userTypeEnum = pgEnum("user_type", ["customer", "staff", "admin"]);

export const authProviderEnum = pgEnum("auth_provider", ["credentials", "google"]);

// ---------------------------------------------------------------------------
// Users — single identity table shared by the public site, portal and admin
// ---------------------------------------------------------------------------

export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    email: varchar("email", { length: 255 }).notNull(),
    passwordHash: text("password_hash"), // null when provider != "credentials"
    provider: authProviderEnum("provider").notNull().default("credentials"),
    fullName: varchar("full_name", { length: 255 }).notNull(),
    phone: varchar("phone", { length: 32 }),
    userType: userTypeEnum("user_type").notNull().default("customer"),
    emailVerifiedAt: timestamp("email_verified_at", { withTimezone: true }),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    emailIdx: uniqueIndex("users_email_idx").on(table.email),
  })
);

// ---------------------------------------------------------------------------
// Roles & Permissions (staff-side RBAC)
// ---------------------------------------------------------------------------

// Seeded roles: Super Administrator, Administrator, Sales Executive,
// Technician, Customer Support, Finance/Accountant, Project Manager, Viewer
// (see Batch 10 — Admin & System Management, "Roles & Permissions").
export const roles = pgTable(
  "roles",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    key: varchar("key", { length: 64 }).notNull(), // e.g. "sales", "technician"
    name: varchar("name", { length: 128 }).notNull(),
    description: text("description"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    keyIdx: uniqueIndex("roles_key_idx").on(table.key),
  })
);

// Seeded permissions map to feature areas across every future module, e.g.
// "leads:manage", "quotes:manage", "projects:manage", "ev:manage",
// "charging:manage", "support:manage", "finance:manage", "admin:full".
export const permissions = pgTable(
  "permissions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    key: varchar("key", { length: 128 }).notNull(),
    description: text("description"),
  },
  (table) => ({
    keyIdx: uniqueIndex("permissions_key_idx").on(table.key),
  })
);

export const rolePermissions = pgTable(
  "role_permissions",
  {
    roleId: uuid("role_id")
      .notNull()
      .references(() => roles.id, { onDelete: "cascade" }),
    permissionId: uuid("permission_id")
      .notNull()
      .references(() => permissions.id, { onDelete: "cascade" }),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.roleId, table.permissionId] }),
  })
);

// ---------------------------------------------------------------------------
// Staff — a user with an operational role inside Eljards
// ---------------------------------------------------------------------------

export const staff = pgTable("staff", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  roleId: uuid("role_id")
    .notNull()
    .references(() => roles.id, { onDelete: "restrict" }),
  title: varchar("title", { length: 128 }), // e.g. "Senior Sales Executive"
  team: varchar("team", { length: 128 }), // e.g. "Solar", "EV & Charging"
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

// ---------------------------------------------------------------------------
// Customers — a user who buys/owns solar, EV and charging solutions
// ---------------------------------------------------------------------------

export const customers = pgTable("customers", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  companyName: varchar("company_name", { length: 255 }), // null for individuals
  address: text("address"),
  city: varchar("city", { length: 128 }),
  state: varchar("state", { length: 128 }),
  country: varchar("country", { length: 128 }).default("Nigeria"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

// ---------------------------------------------------------------------------
// Relations
// ---------------------------------------------------------------------------

export const usersRelations = relations(users, ({ one }) => ({
  staff: one(staff, { fields: [users.id], references: [staff.userId] }),
  customer: one(customers, { fields: [users.id], references: [customers.userId] }),
}));

export const staffRelations = relations(staff, ({ one }) => ({
  user: one(users, { fields: [staff.userId], references: [users.id] }),
  role: one(roles, { fields: [staff.roleId], references: [roles.id] }),
}));

export const rolesRelations = relations(roles, ({ many }) => ({
  rolePermissions: many(rolePermissions),
  staff: many(staff),
}));

export const permissionsRelations = relations(permissions, ({ many }) => ({
  rolePermissions: many(rolePermissions),
}));

export const rolePermissionsRelations = relations(rolePermissions, ({ one }) => ({
  role: one(roles, { fields: [rolePermissions.roleId], references: [roles.id] }),
  permission: one(permissions, {
    fields: [rolePermissions.permissionId],
    references: [permissions.id],
  }),
}));

export const customersRelations = relations(customers, ({ one }) => ({
  user: one(users, { fields: [customers.userId], references: [users.id] }),
}));

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Role = typeof roles.$inferSelect;
export type Permission = typeof permissions.$inferSelect;
export type Staff = typeof staff.$inferSelect;
export type Customer = typeof customers.$inferSelect;
