---
name: api-scaffolding
description: "Scaffold a new REST API endpoint with route handler, Zod validation schema, and tests. Use when: adding a new resource, creating CRUD endpoints, scaffolding a new route file, bootstrapping an API module."
argument-hint: "Resource name (e.g. 'comments' or 'users')"
---

# API Endpoint Scaffolding

## When to Use

- Adding a brand-new resource to the API (e.g. comments, tags, users)
- Need complete CRUD boilerplate with consistent patterns
- Want route, model, and test files generated together

## Procedure

1. **Get the resource name** from the user (singular form, e.g. "comment")
2. **Create the model** at `src/models/{resource}.ts` using the [model template](./templates/model.ts.template) — define a Zod schema and TypeScript interface
3. **Create the route** at `src/routes/{resource}s.ts` using the [route template](./templates/route.ts.template) — implement GET (list), GET (by id), POST, PATCH, DELETE
4. **Register the route** in `src/index.ts` — add the import and `app.use()` call
5. **Create the test** at `tests/{resource}s.test.ts` using the [test template](./templates/test.ts.template)
6. **Verify** by checking for TypeScript errors and confirming the route is mounted

## Output

After scaffolding, the user will have:
- `src/models/{resource}.ts` — Zod schemas + TypeScript interface
- `src/routes/{resource}s.ts` — Full CRUD route handler
- `tests/{resource}s.test.ts` — Basic test suite
- Updated `src/index.ts` with the new route registered

## Important

- Follow existing patterns in `src/routes/tasks.ts` for consistent style
- Use UUIDs for IDs, parameterized queries for SQL, `.safeParse()` for validation
- Resource names should be singular in the model, plural in routes/tables
