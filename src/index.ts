import { createApp } from "./app";
import { env } from "./config/env";
import { closeDatabaseConnection } from "./db";

const app = createApp().listen(env.port);

console.log(
  `Server running at http://${app.server?.hostname ?? "localhost"}:${app.server?.port ?? env.port}`,
);

async function shutdown(signal: string) {
  console.log(`Received ${signal}, shutting down gracefully...`);
  await app.stop();
  await closeDatabaseConnection();
  process.exit(0);
}

process.on("SIGINT", () => {
  void shutdown("SIGINT");
});

process.on("SIGTERM", () => {
  void shutdown("SIGTERM");
});
