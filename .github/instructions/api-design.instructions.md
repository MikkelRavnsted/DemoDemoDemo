---
description: "Use when designing REST API endpoints, adding new routes, or modifying HTTP handlers. Covers URL structure, request/response patterns, and status code conventions."
applyTo: "src/routes/**"
---

# REST API Design Guidelines

## URL Conventions

- Use plural nouns for resource collections: `/api/tasks`, `/api/projects`
- Use resource IDs in the path for single items: `/api/tasks/:id`
- Nested resources for strong ownership: `/api/projects/:id/tasks`
- Query parameters for filtering and pagination: `?status=todo&priority=high`

## HTTP Methods

| Method | Purpose                | Success Code | Returns        |
|--------|------------------------|------------- |----------------|
| GET    | Retrieve resource(s)   | 200          | Resource / list |
| POST   | Create new resource    | 201          | Created resource|
| PATCH  | Partial update         | 200          | Updated resource|
| DELETE | Remove resource        | 204          | Empty body      |

## Request Validation

- Always validate request body with a Zod schema before processing
- Use `.safeParse()` — never `.parse()` which throws
- Return `400` with `{ error: "Validation failed", details: issues }` on invalid input
- Validate path parameters (e.g. check UUID format) where relevant

## Response Shape

```typescript
// Success (single resource)
res.json({ id, title, status, ... });

// Success (collection)
res.json([{ id, title, ... }, ...]);

// Error
res.status(400).json({ error: "Validation failed", details: [...] });
res.status(404).json({ error: "Task not found" });
```

## Security

- Never trust client input — validate and sanitize everything
- Use parameterized queries for all database operations
- Do not leak internal details (stack traces, SQL errors) in responses
