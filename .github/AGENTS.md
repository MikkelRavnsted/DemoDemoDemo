# TaskFlow API — Project Guidelines

## Overview

TaskFlow is a task management REST API built with TypeScript, Express, and SQLite (better-sqlite3). It provides CRUD operations for tasks and projects with input validation via Zod.

## Code Style

- **Language**: TypeScript with strict mode enabled
- **Runtime**: Node.js with ES modules (`"module": "Node16"`)
- **Formatting**: Use consistent 2-space indentation
- **Imports**: Use `.js` extensions in relative imports (required for Node16 module resolution)
- **Types**: Prefer `interface` for object shapes, `type` for unions/intersections. Use Zod schemas as the source of truth for validation and derive types from them when possible

## Architecture

```
src/
├── index.ts              # Express app setup and server start
├── routes/               # Route handlers grouped by resource
├── models/               # Zod schemas and TypeScript interfaces
├── middleware/            # Express middleware (error handling, logging)
└── db/                   # Database connection and migrations
```

- **Routes** handle HTTP concerns (parsing request, sending response)
- **Models** define validation schemas and types — no business logic
- **Middleware** is reusable across routes
- **Database** uses raw SQL with parameterized queries — no ORM

## Build & Test

```bash
npm install          # Install dependencies
npm run dev          # Start dev server with hot reload (tsx watch)
npm run build        # Compile TypeScript to dist/
npm test             # Run tests with vitest
npm run lint         # Run ESLint
npm run migrate      # Run database migrations
```

## Conventions

- All API responses return JSON
- Use Zod's `.safeParse()` for input validation — never trust raw `req.body`
- Database queries use parameterized statements (named `@param` or positional `?`) — never concatenate user input into SQL
- HTTP status codes: `201` for creation, `204` for deletion, `400` for validation errors, `404` for not found, `500` for server errors
- UUIDs for all entity IDs — generated server-side with the `uuid` package
- Error responses follow the shape: `{ error: string, details?: unknown }`
