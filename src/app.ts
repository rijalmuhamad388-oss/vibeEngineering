import { Elysia } from "elysia";
import { env } from "./config/env";
import { healthRoutes } from "./routes/health";

export function createApp() {
  return new Elysia()
    .onError(({ code, error, set }) => {
      if (code === "NOT_FOUND") {
        set.status = 404;
        return { error: "Route not found" };
      }

      if (code === "VALIDATION") {
        set.status = 400;
        return {
          error: "Validation failed",
          details: env.isProduction ? undefined : error.message,
        };
      }

      const status = typeof set.status === "number" && set.status >= 400 ? set.status : 500;
      set.status = status;

      return {
        error: "Internal server error",
        details: env.isProduction
          ? undefined
          : error instanceof Error
            ? error.message
            : "Unknown error",
      };
    })
    .get("/", () => ({
      name: "vibe-engineering",
      status: "ok",
      environment: env.nodeEnv,
    }))
    .use(healthRoutes);
}
