import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { env } from "../config/env";
import * as schema from "./schema";

function createMySqlPool() {
  if (env.db.url) {
    return mysql.createPool(env.db.url);
  }

  return mysql.createPool({
    host: env.db.host,
    port: env.db.port,
    user: env.db.user,
    password: env.db.password,
    database: env.db.database,
    waitForConnections: true,
    connectionLimit: 10,
  });
}

export const pool = createMySqlPool();
export const db = drizzle(pool, { schema, mode: "default" });

export async function checkDatabaseConnection(): Promise<void> {
  await db.execute(sql`SELECT 1`);
}

export async function closeDatabaseConnection(): Promise<void> {
  await pool.end();
}
