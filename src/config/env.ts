export interface DatabaseConfig {
  url?: string;
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
}

export interface EnvConfig {
  port: number;
  nodeEnv: string;
  isProduction: boolean;
  db: DatabaseConfig;
}

function parsePort(value: string | undefined, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    throw new Error(`Invalid port number: "${value}"`);
  }
  return parsed;
}

const nodeEnv = Bun.env.NODE_ENV ?? "development";

export const env: EnvConfig = {
  port: parsePort(Bun.env.PORT, 3000),
  nodeEnv,
  isProduction: nodeEnv === "production",
  db: {
    url: Bun.env.DATABASE_URL?.trim() || undefined,
    host: Bun.env.DB_HOST ?? "127.0.0.1",
    port: parsePort(Bun.env.DB_PORT, 3306),
    user: Bun.env.DB_USER ?? "root",
    password: Bun.env.DB_PASSWORD ?? "",
    database: Bun.env.DB_NAME ?? "app_db",
  },
};
