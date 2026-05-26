---
description: "Use when writing or editing TypeScript files. Covers strict typing conventions, import style, and error handling patterns for this project."
applyTo: "**/*.ts"
---

# TypeScript Conventions

## Strict Typing

- Enable `strict: true` — never use `any` unless absolutely unavoidable, and document why
- Prefer `unknown` over `any` for values from external sources, then narrow with type guards
- Use `as const` for literal object/array values that should not be widened

## Import Style

- Always include `.js` extension on relative imports (Node16 module resolution requires it)
- Group imports: 1) Node built-ins, 2) third-party packages, 3) local modules
- Use `import type` for type-only imports to avoid runtime overhead

## Error Handling

- Wrap async route handlers to catch rejected promises — Express does not handle them by default
- Validate all external input at the boundary with Zod schemas before using it
- Return structured error objects: `{ error: string, details?: unknown }`
- Never expose internal error messages or stack traces in API responses

## Naming

- Files: `kebab-case.ts`
- Interfaces/Types: `PascalCase`
- Variables/Functions: `camelCase`
- Constants: `UPPER_SNAKE_CASE` for true compile-time constants, `camelCase` for runtime values
