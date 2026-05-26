---
name: db-migration
description: "Create a new database migration file for schema changes. Use when: adding a table, altering columns, adding indexes, creating foreign keys, changing schema, database refactoring."
argument-hint: "Describe the schema change (e.g. 'add comments table' or 'add due_date index to tasks')"
---

# Database Migration Skill

## When to Use

- Adding a new database table
- Adding, removing, or modifying columns
- Creating or dropping indexes
- Adding foreign key constraints
- Any schema change that should be tracked and reproducible

## Procedure

1. **Determine the next migration number** — check existing files in `src/db/migrations/` and increment
2. **Generate the migration file** at `src/db/migrations/{number}_{description}.sql` using the [migration template](./templates/migration.sql.template)
3. **Write the SQL** — use `IF NOT EXISTS` / `IF EXISTS` to make it idempotent
4. **Update `src/db/connection.ts`** if the migration adds a new table that needs to be created on startup
5. **Verify** the SQL is valid by checking for syntax errors

## Migration Naming

Format: `{NNN}_{short_description}.sql`

Examples:
- `001_create_tasks.sql`
- `002_create_projects.sql`
- `003_add_tags_table.sql`
- `004_add_priority_index.sql`

## Rules

- Migrations MUST be idempotent (safe to run multiple times)
- NEVER modify an existing migration — always create a new one
- Use `CREATE TABLE IF NOT EXISTS` and `CREATE INDEX IF NOT EXISTS`
- For destructive changes, add a comment explaining the impact
- Always specify `ON DELETE` behavior for foreign keys
