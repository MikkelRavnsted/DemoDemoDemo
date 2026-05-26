---
description: "Review code for common security vulnerabilities. Checks for SQL injection, input validation gaps, information leaks, and insecure patterns."
agent: "agent"
argument-hint: "File or folder to review, e.g. 'src/routes/'"
tools: [read, search]
---

Perform a security review of the specified code. Check for:

## Checklist

1. **SQL Injection** — Are all database queries using parameterized statements? Flag any string concatenation in SQL
2. **Input Validation** — Is all user input validated with Zod schemas before use? Are there any raw `req.body`, `req.query`, or `req.params` values used without validation?
3. **Information Leakage** — Are internal error details, stack traces, or database errors exposed in API responses?
4. **Missing Auth** — Are there endpoints that should require authentication but don't?
5. **Insecure Defaults** — Are there overly permissive CORS settings, missing rate limiting, or disabled security headers?

## Output

For each finding, report:
- **Severity**: Critical / High / Medium / Low
- **Location**: File and line number
- **Issue**: What the vulnerability is
- **Fix**: How to resolve it

If no issues are found, confirm that the code passes the review.
