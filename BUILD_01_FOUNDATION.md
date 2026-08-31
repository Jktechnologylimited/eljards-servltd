# Build 01 — Platform Foundation

Status: **Complete**, scoped per the ELJARDS implementation plan, extending
the existing codebase in place (no new repo), with EV + Charging included
in the IA from the start.

## What was built

### 1. Database foundation (Neon Postgres + Drizzle ORM)
- `lib/db/schema.ts` — core tables only: `users`, `roles`, `permissions`,
  `role_permissions`, `staff`, `customers`. Business-module tables
  (products, quotes, projects, EV vehicles, charging stations, tickets...)
  are intentionally **not** here — they belong to their own later builds
  (04, 05, 07, 09) so this stays a stable spine.
- `lib/db/index.ts` — lazy Neon/Drizzle client, reads `DATABASE_URL`.
- `drizzle.config.ts` + `npm run db:generate` / `db:migrate` / `db:studio`.
- `lib/db/seed.ts` — seeds roles + permissions from `lib/auth/permissions.ts`.

### 2. Auth & RBAC foundation
- `lib/auth/session.ts` — platform session (JWT via `jose`, Edge-safe),
  separate from and additional to the existing blog CMS admin auth
  (`lib/auth.ts`), which is untouched.
- `lib/auth/permissions.ts` — permission registry + seeded role→permission
  map (Super Admin, Administrator, Sales Executive, Technician, Customer
  Support, Accountant, Project Manager, Viewer), including EV/Charging
  permission keys.
- `lib/auth/rbac.ts` — `hasPermission()`, `isStaffOrAdmin()`, `isCustomer()`.
- Full registration/login **UI** is Build 02, per the plan — this build
  only lays the primitives so that build has something real to sit on.

### 3. Design system
- `app/globals.css` rebuilt with real Eljards brand tokens (color system
  from Batch 13, Plus Jakarta Sans from Batch 14/16 — see in-file note
  about the two design docs disagreeing on exact hex values/typeface).
- New shared components: `Badge`, `Alert`, `Tabs`, `Table`, `Pagination`
  (joining the existing `Button`, `Card`, `Input`, `Textarea`, `Accordion`).

### 4. Route structure — Public / Portal / Admin
- **Public**: existing pages kept as-is, nav upgraded to the EV/UI Redesign
  01 IA — Solutions (Solar, EVs, EV Charging, Solar+EV), Products, Services,
  About, Testimonials, Blog, Contact. New nav destinations that don't have
  full builds yet render an honest "coming soon" (`ComingSoon` component)
  rather than 404ing or faking a finished feature:
  `/solutions`, `/solutions/electric-vehicles`, `/solutions/ev-charging`,
  `/solutions/solar-ev`, `/products`.
- **Portal**: `/portal/*` now real, protected routes (`middleware.ts`),
  gated on the new platform session. Since Build 02 hasn't shipped yet,
  nobody can obtain a session — `/portal` redirects to `/portal/login`,
  which explains registration is coming and links to Contact instead. This
  is expected, not a bug: the point of Build 01 is the structure existing
  and already wired to real auth checks, ready for Build 06 to fill in.
- **Admin**: existing blog CMS at `/admin` is **completely unchanged** and
  still works exactly as before (verified: login, session, protected
  routes). The full operations admin shell (Batch 10 IA) is deferred until
  Build 02 ships staff auth — building an empty shell with no real login
  yet would be premature.

## Explicit scoping decisions (things NOT in this build)

- No commerce, CRM, quotes, projects, EV catalogue, charging map, support
  tickets, inventory, or finance modules — all later builds, per the plan.
- No registration/login UI — Build 02.
- `/admin` was not restructured into the full ops shell — deferred until
  Build 02 gives it real staff sessions to protect.
- DB schema is defined but **not migrated** — no `DATABASE_URL` is
  available in this environment. Run `npm run db:generate && npm run
  db:migrate && npx tsx lib/db/seed.ts` once you have a Neon connection
  string in `.env.local` (see `.env.example`).

## Verified

- Clean `npm install` + `npm run build` (font fetch requires network
  access to Google Fonts, unavailable in the build sandbox but not an
  issue in a real deploy — verified separately with the font loader
  swapped out that everything else compiles and every route renders).
- `/portal` and `/admin` both correctly redirect unauthenticated visitors.
- Existing blog CMS login/session flow re-verified working, untouched.
- All new nav links resolve (no dead links).

## Next: Build 02 — Authentication & Users

Registration, login, logout, password reset, email verification, sessions,
customer/staff distinction wired into `lib/auth/session.ts`, and roles
seeded into the DB via `lib/db/seed.ts`.
