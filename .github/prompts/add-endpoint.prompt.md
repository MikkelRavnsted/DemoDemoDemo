---
description: "Add a new REST API endpoint to the TaskFlow project. Generates route handler, model schema, and test scaffolding for a new resource."
agent: "agent"
argument-hint: "Resource name, e.g. 'comments'"
tools: [read, edit, search, execute]
---

Add a new REST API resource to the TaskFlow project.

## Instructions

1. Ask me for the resource name and fields if not provided
2. Create a Zod validation schema in `src/models/`
3. Create a route handler in `src/routes/` with full CRUD (GET list, GET by id, POST, PATCH, DELETE)
4. Register the route in `src/index.ts`
5. Add the table creation SQL to `src/db/connection.ts`
6. Create a basic test file in `tests/`

Follow the existing patterns in [tasks route](src/routes/tasks.ts) and [task model](src/models/task.ts) for consistent style.
