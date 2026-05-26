# TaskFlow API — Copilot Instructions

## Project Overview

TaskFlow is a task management REST API built with **TypeScript**, **Express**, and **SQLite** (better-sqlite3). It exposes CRUD endpoints for tasks and projects with Zod-based input validation.

## Architecture

- **Routes** (`src/routes/`) — Handle HTTP concerns: parse requests, call the database, send responses
- **Models** (`src/models/`) — Define Zod validation schemas and TypeScript interfaces
- **Middleware** (`src/middleware/`) — Reusable Express middleware (error handling, logging)
- **Database** (`src/db/`) — SQLite connection (better-sqlite3, synchronous API) and migrations

No ORM — use raw SQL with parameterized queries.

## Key Conventions

- **Validation**: Always use Zod `.safeParse()`, never `.parse()`. Validate all external input at the boundary.
- **IDs**: UUIDs generated server-side with the `uuid` package. Never accept client-generated IDs.
- **Imports**: Use `.js` extensions on all relative imports (Node16 module resolution).
- **Error responses**: `{ error: string, details?: unknown }`. Never expose stack traces or internal errors.
- **Database queries**: Always parameterized (`?` or `@param`). Never concatenate user input into SQL.
- **HTTP status codes**: `200` read, `201` create, `204` delete, `400` validation error, `404` not found.
- **Naming**: `camelCase` in TypeScript, `snake_case` in database columns/tables, `kebab-case` for filenames.

## Commands

| Command           | Purpose                              |
|-------------------|--------------------------------------|
| `npm run dev`     | Start dev server with hot reload     |
| `npm run build`   | Compile TypeScript to `dist/`        |
| `npm test`        | Run tests with Vitest                |
| `npm run lint`    | Run ESLint                           |
| `npm run migrate` | Run database migrations              |

## Testing

- Use **Vitest** with **supertest** for HTTP assertions
- Tests use an in-memory SQLite database (`:memory:` via `DB_PATH` env var)
- Initialize the database in `beforeAll`

## Do NOT

- Use `any` — prefer `unknown` and narrow with type guards
- Use an ORM or query builder — raw SQL only
- Skip input validation on any route handler
- Modify existing migrations — create new ones instead
