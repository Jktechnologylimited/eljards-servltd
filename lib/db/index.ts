// lib/db/index.ts
// Neon Postgres client + Drizzle instance. Requires DATABASE_URL to be set
// (see .env.example). Not connecting yet is fine at build time — this only
// throws if something actually tries to query before the env var exists.

import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

function getConnectionString(): string {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL is not set. Copy .env.example to .env.local and add your Neon connection string."
    );
  }
  return url;
}

// Lazily create the client so importing this module doesn't crash pages
// that don't touch the database (most of the public site, for now).
let _db: ReturnType<typeof drizzle<typeof schema>> | null = null;

export function getDb() {
  if (!_db) {
    const sql = neon(getConnectionString());
    _db = drizzle(sql, { schema });
  }
  return _db;
}
