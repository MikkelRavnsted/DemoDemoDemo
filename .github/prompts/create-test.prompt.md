---
description: "Generate test cases for a route handler or model. Creates vitest tests covering happy paths, validation errors, edge cases, and error scenarios."
agent: "agent"
argument-hint: "File to test, e.g. 'src/routes/tasks.ts'"
tools: [read, edit, search]
---

Generate comprehensive test cases for the specified file.

## Instructions

1. Read the target file to understand its functionality
2. Read existing tests in `tests/` to follow established patterns
3. Generate tests covering:
   - **Happy paths** — All successful operations
   - **Validation errors** — Invalid input, missing required fields
   - **Not found** — Operations on non-existent resources
   - **Edge cases** — Empty strings, boundary values, special characters
4. Use `vitest` with `describe`/`it`/`expect`
5. Use in-memory SQLite (`process.env.DB_PATH = ":memory:"`) for test isolation
6. Write the test file to `tests/{filename}.test.ts`

Follow the patterns in [existing tests](tests/tasks.test.ts).
