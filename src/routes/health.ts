import { Elysia } from "elysia";
import { checkDatabaseConnection } from "../db";

function getErrorMessage(error: unknown): string {
  if (!(error instanceof Error)) {
    return "Database connection failed";
  }

  const root = error.cause instanceof Error ? error.cause : error;
  if (root.message) {
    return root.message;
  }

  const code = (root as { code?: unknown }).code;
  return typeof code === "string" && code ? code : root.name || "Database connection failed";
}

export const healthRoutes = new Elysia({ prefix: "/health" }).get("/", async ({ set }) => {
  const timestamp = new Date().toISOString();

  try {
    await checkDatabaseConnection();
    return {
      status: "ok",
      database: "connected",
      timestamp,
    };
  } catch (error) {
    set.status = 503;
    return {
      status: "degraded",
      database: "disconnected",
      error: getErrorMessage(error),
      timestamp,
    };
  }
});
