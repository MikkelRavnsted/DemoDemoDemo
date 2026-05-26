---
name: generate-api-docs
description: "Generate API documentation from route handlers. Use when: writing API docs, documenting endpoints, creating OpenAPI specs, updating route documentation, generating curl examples."
argument-hint: "Route file or resource to document (e.g. 'tasks' or 'all')"
---

# API Documentation Generator

## When to Use

- Documenting API endpoints for a resource
- Generating curl examples for testing
- Creating a reference for frontend developers
- Reviewing what endpoints exist and their contracts

## Procedure

1. **Identify the routes** — read the route files in `src/routes/` to find all endpoints
2. **Read the models** — check `src/models/` for Zod schemas to determine request/response shapes
3. **Generate documentation** in Markdown format following the [docs template](./references/api-docs-template.md)
4. **Include for each endpoint**:
   - HTTP method and URL
   - Description of what the endpoint does
   - Request body schema (if applicable) with required/optional fields
   - Response format with example JSON
   - Possible error responses
   - A curl example
5. **Write the output** to `docs/api/{resource}.md`

## Output Format

Each documented resource gets its own file in `docs/api/` with a consistent format. See the [template](./references/api-docs-template.md) for the exact structure.
