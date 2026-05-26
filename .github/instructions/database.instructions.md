---
description: "Use when writing database queries, creating tables, adding indexes, or working with SQLite and better-sqlite3. Covers query safety, schema design, and migration patterns."
applyTo: "src/db/**"
---

# Database Guidelines

## SQLite with better-sqlite3

- This project uses **better-sqlite3** (synchronous API) — NOT the async `sqlite3` package
- All operations are synchronous — no `await` needed for database calls
- Always get the database instance via `getDb()` from `src/db/connection.ts`

## Query Safety

- **Always** use parameterized queries — NEVER concatenate user input into SQL strings
- Positional parameters: `db.prepare("SELECT * FROM tasks WHERE id = ?").get(id)`
- Named parameters: `db.prepare("SELECT * FROM tasks WHERE status = @status").all({ status })`
- Escape identifiers if dynamically constructing column names (rare — avoid when possible)

## Schema Conventions

- Table names: `snake_case`, plural (`tasks`, `projects`)
- Column names: `snake_case` (`created_at`, `project_id`)
- Primary keys: `TEXT` type using UUIDs (not auto-increment integers)
- Timestamps: `TEXT` using ISO 8601 format via `datetime('now')`
- Foreign keys: Always define `ON DELETE` behavior explicitly
- Enable `PRAGMA foreign_keys = ON` (done in connection setup)

## Indexes

- Create indexes for columns frequently used in WHERE clauses
- Name pattern: `idx_{table}_{column}` (e.g. `idx_tasks_status`)
- Composite indexes for queries that filter on multiple columns together

## Migrations

- Each migration is a separate `.sql` file in `src/db/migrations/`
- Migrations run in alphabetical order — prefix with timestamps: `001_create_tasks.sql`
- Migrations must be idempotent: use `CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`
- Never modify a migration that has already been applied — create a new one instead
