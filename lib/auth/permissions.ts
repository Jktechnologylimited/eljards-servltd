// lib/auth/permissions.ts
// Central permission registry + default role→permission map. Every staff
// role is explicit about what it can touch — nothing (including "admin")
// implicitly gets everything except the seeded Super Administrator role.
//
// Permission keys are namespaced "domain:action" so future builds can add
// new domains (ev, charging, inventory, finance...) without touching
// existing roles.

export const PERMISSIONS = {
  // CRM / Sales
  LEADS_MANAGE: "leads:manage",
  CUSTOMERS_MANAGE: "customers:manage",
  QUOTES_MANAGE: "quotes:manage",
  CRM_VIEW: "crm:view",

  // Solar
  SOLAR_ASSESSMENTS_MANAGE: "solar_assessments:manage",

  // EV & Charging (new — EV/UI Redesign)
  EV_CATALOGUE_MANAGE: "ev:manage",
  EV_ENQUIRIES_MANAGE: "ev_enquiries:manage",
  CHARGING_STATIONS_MANAGE: "charging_stations:manage",
  CHARGING_INSTALLATIONS_MANAGE: "charging_installations:manage",

  // Projects & field ops
  PROJECTS_MANAGE: "projects:manage",
  INSTALLATIONS_MANAGE: "installations:manage",
  MAINTENANCE_MANAGE: "maintenance:manage",

  // Support
  TICKETS_MANAGE: "tickets:manage",
  LIVE_CHAT_MANAGE: "live_chat:manage",
  SERVICE_REQUESTS_MANAGE: "service_requests:manage",

  // Finance
  INVOICES_MANAGE: "invoices:manage",
  PAYMENTS_MANAGE: "payments:manage",
  FINANCIAL_REPORTS_VIEW: "financial_reports:view",

  // Inventory
  INVENTORY_MANAGE: "inventory:manage",

  // Content (blog CMS, folded in from earlier build)
  CONTENT_MANAGE: "content:manage",

  // Platform administration
  USERS_MANAGE: "users:manage",
  ROLES_MANAGE: "roles:manage",
  SYSTEM_SETTINGS_MANAGE: "system_settings:manage",
} as const;

export type PermissionKey = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

// Seeded staff roles (Batch 10 — Roles & Permissions, extended with EV/Charging).
export const DEFAULT_ROLES = {
  SUPER_ADMIN: "super_admin",
  ADMINISTRATOR: "administrator",
  SALES_EXECUTIVE: "sales_executive",
  TECHNICIAN: "technician",
  CUSTOMER_SUPPORT: "customer_support",
  ACCOUNTANT: "accountant",
  PROJECT_MANAGER: "project_manager",
  VIEWER: "viewer",
} as const;

export type DefaultRoleKey = (typeof DEFAULT_ROLES)[keyof typeof DEFAULT_ROLES];

// Super Administrator implicitly has every permission (checked separately
// in hasPermission) so it isn't enumerated here.
export const ROLE_PERMISSIONS: Record<Exclude<DefaultRoleKey, "super_admin">, PermissionKey[]> = {
  [DEFAULT_ROLES.ADMINISTRATOR]: Object.values(PERMISSIONS),
  [DEFAULT_ROLES.SALES_EXECUTIVE]: [
    PERMISSIONS.LEADS_MANAGE,
    PERMISSIONS.CUSTOMERS_MANAGE,
    PERMISSIONS.QUOTES_MANAGE,
    PERMISSIONS.CRM_VIEW,
    PERMISSIONS.SOLAR_ASSESSMENTS_MANAGE,
    PERMISSIONS.EV_ENQUIRIES_MANAGE,
  ],
  [DEFAULT_ROLES.TECHNICIAN]: [
    PERMISSIONS.PROJECTS_MANAGE,
    PERMISSIONS.INSTALLATIONS_MANAGE,
    PERMISSIONS.MAINTENANCE_MANAGE,
    PERMISSIONS.CHARGING_INSTALLATIONS_MANAGE,
    PERMISSIONS.SERVICE_REQUESTS_MANAGE,
  ],
  [DEFAULT_ROLES.CUSTOMER_SUPPORT]: [
    PERMISSIONS.CUSTOMERS_MANAGE,
    PERMISSIONS.TICKETS_MANAGE,
    PERMISSIONS.LIVE_CHAT_MANAGE,
    PERMISSIONS.SERVICE_REQUESTS_MANAGE,
  ],
  [DEFAULT_ROLES.ACCOUNTANT]: [
    PERMISSIONS.INVOICES_MANAGE,
    PERMISSIONS.PAYMENTS_MANAGE,
    PERMISSIONS.FINANCIAL_REPORTS_VIEW,
  ],
  [DEFAULT_ROLES.PROJECT_MANAGER]: [
    PERMISSIONS.PROJECTS_MANAGE,
    PERMISSIONS.INSTALLATIONS_MANAGE,
    PERMISSIONS.MAINTENANCE_MANAGE,
    PERMISSIONS.CHARGING_INSTALLATIONS_MANAGE,
    PERMISSIONS.CRM_VIEW,
  ],
  [DEFAULT_ROLES.VIEWER]: [PERMISSIONS.CRM_VIEW, PERMISSIONS.FINANCIAL_REPORTS_VIEW],
};
