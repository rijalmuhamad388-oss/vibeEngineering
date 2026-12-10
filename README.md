# Vibe Engineering Backend

Backend foundation built with **Bun**, **ElysiaJS**, **Drizzle ORM**, and **MySQL**.

## Prerequisites

- [Bun](https://bun.sh/) (v1.x or newer)
- MySQL server (v8.x or compatible)

## Project Structure

```text
.
├── drizzle.config.ts       # Drizzle Kit configuration (MySQL)
├── .env.example            # Environment variable template
├── package.json            # Scripts & dependencies
├── tsconfig.json           # TypeScript configuration
└── src/
    ├── index.ts            # Application entry point & graceful shutdown
    ├── app.ts              # ElysiaJS instance, routes & error handling
    ├── config/
    │   └── env.ts          # Typed environment configuration
    ├── db/
    │   ├── index.ts        # MySQL pool & Drizzle client
    │   └── schema.ts       # Drizzle database schema definitions
    └── routes/
        └── health.ts       # Health check route (/health)
```

## Getting Started

1. **Install dependencies**

   ```bash
   bun install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env` and fill in your MySQL credentials:

   ```bash
   cp .env.example .env
   ```

3. **Push schema or run migrations**

   ```bash
   # Generate SQL migration files from src/db/schema.ts
   bun run db:generate

   # Apply migrations to MySQL
   bun run db:migrate

   # Or push schema directly during development
   bun run db:push
   ```

4. **Run the server**

   ```bash
   # Development mode (auto-reload)
   bun run dev

   # Production mode
   bun run start
   ```

## Scripts

- `bun run dev` — Start development server with file watching
- `bun run start` — Start production server
- `bun run typecheck` — Run TypeScript type checking (`tsc --noEmit`)
- `bun run db:generate` — Generate Drizzle migrations
- `bun run db:migrate` — Apply Drizzle migrations
- `bun run db:push` — Push schema changes directly to MySQL
- `bun run db:studio` — Open Drizzle Studio

## Endpoints

- `GET /` — Basic service status
- `GET /health` — Application & MySQL connectivity health check
