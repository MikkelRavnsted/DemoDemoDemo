---
name: seed-data
description: "Generate a seed-data script that populates the database with realistic sample data for demos and development. Use when: seeding the database, creating test data, populating dev data, generating sample records."
argument-hint: "Number of records or specific scenario (e.g. '20 tasks' or 'overdue project')"
---

# Seed Data Generator

## When to Use

- Need realistic sample data for a demo or presentation
- Want to populate the local dev database quickly
- Testing how the UI or API looks with real-ish data

## Procedure

1. **Check which tables exist** — read `src/db/connection.ts` to see the current schema
2. **Check the models** — read files in `src/models/` to understand valid field values (enums, constraints)
3. **Ask the user** how many records they want (default: 5 projects with 3–5 tasks each)
4. **Create the seed script** at `src/db/seed.ts` that:
   - Imports `getDb` from `../db/connection.js`
   - Imports `uuid` for generating IDs
   - Inserts projects first, then tasks linked to those projects
   - Uses realistic names (not "Test 1", "Test 2")
   - Spreads tasks across all statuses and priorities
   - Adds some tasks with past due dates to show overdue items
5. **Add an npm script** — add `"seed": "tsx src/db/seed.ts"` to `package.json` scripts
6. **Run the seed** — execute `npm run seed` and confirm output

## Data Guidelines

- Project names should sound like real software projects (e.g. "Mobile App Redesign", "Q3 Marketing Site")
- Task titles should be specific actions (e.g. "Set up CI pipeline", "Design login page mockup")
- Spread statuses: ~30% todo, ~40% in-progress, ~30% done
- Spread priorities: ~20% high, ~50% medium, ~30% low
- Set some `due_date` values in the past to create "overdue" tasks
