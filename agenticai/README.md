# TaskFlow API — Agentic AI Demo Project

A task management REST API built with TypeScript, Express, and SQLite, designed to showcase **VS Code Copilot's agentic AI customization files**.

## The Project

TaskFlow is a simple CRUD API for managing tasks and projects. The actual application code is intentionally straightforward — the real showcase is the `.github/` folder containing all the agentic AI configuration files.

### Quick Start

```bash
npm install
npm run dev     # Start dev server on http://localhost:3000
npm test        # Run tests
```

### API Endpoints

| Method | URL                  | Description          |
|--------|----------------------|----------------------|
| GET    | `/api/tasks`         | List tasks (filterable) |
| GET    | `/api/tasks/:id`     | Get a task           |
| POST   | `/api/tasks`         | Create a task        |
| PATCH  | `/api/tasks/:id`     | Update a task        |
| DELETE | `/api/tasks/:id`     | Delete a task        |
| GET    | `/api/projects`      | List projects        |
| GET    | `/api/projects/:id`  | Get project + tasks  |
| POST   | `/api/projects`      | Create a project     |
| PATCH  | `/api/projects/:id`  | Update a project     |
| DELETE | `/api/projects/:id`  | Delete a project     |
| GET    | `/health`            | Health check         |

---

## Agentic AI Files Explained

All customization files live in `.github/` and are version-controlled with the project. Here's what each file type does and how it works.

### 1. `AGENTS.md` — Workspace Instructions

**File:** [`.github/AGENTS.md`](.github/AGENTS.md)

**What it is:** Project-wide guidelines that are **automatically included in every Copilot chat interaction** within this workspace. Think of it as "always-on context" that tells Copilot about your project's conventions.

**How it works:**
- Loaded automatically — no manual activation needed
- Describes the tech stack, architecture, code style, and conventions
- Every response Copilot gives will be informed by these guidelines

**What's in ours:**
- Project overview (TypeScript + Express + SQLite)
- Architecture diagram showing folder structure
- Build/test commands
- Coding conventions (Zod for validation, parameterized SQL, UUID primary keys)

**Key principle:** Keep it minimal — only include what applies to *every* task. Specific guidelines go in `.instructions.md` files instead.

---

### 2. `.instructions.md` — File-Specific Instructions

**Files:**  
- [`.github/instructions/typescript.instructions.md`](.github/instructions/typescript.instructions.md)  
- [`.github/instructions/api-design.instructions.md`](.github/instructions/api-design.instructions.md)  
- [`.github/instructions/database.instructions.md`](.github/instructions/database.instructions.md)  

**What they are:** Context-sensitive guidelines that activate **only when relevant** — either when you're working on matching files, or when Copilot detects a related task.

**How they work — two discovery modes:**

| Mode | Frontmatter | When it activates |
|------|-------------|-------------------|
| **Explicit** | `applyTo: "**/*.ts"` | Automatically included when you're editing any `.ts` file |
| **On-demand** | `description: "Use when..."` | Copilot reads the description and decides to load it when relevant |

**What's in ours:**

| File | `applyTo` | Purpose |
|------|-----------|---------|
| `typescript.instructions.md` | `**/*.ts` | Strict typing rules, import style, naming conventions |
| `api-design.instructions.md` | `src/routes/**` | REST conventions, HTTP methods, validation patterns |
| `database.instructions.md` | `src/db/**` | SQLite query safety, schema conventions, migration rules |

**Key principle:** One concern per file. The `description` field is critical — it's how Copilot decides whether to load the instruction. Use the "Use when..." pattern with specific keywords.

---

### 3. `SKILL.md` — Agent Skills

**Folders:**  
- [`.github/skills/api-scaffolding/`](.github/skills/api-scaffolding/)  
- [`.github/skills/db-migration/`](.github/skills/db-migration/)  
- [`.github/skills/generate-api-docs/`](.github/skills/generate-api-docs/)  

**What they are:** Multi-step workflows with bundled assets (templates, scripts, reference docs). Skills appear as **slash commands** in chat — type `/` to see them.

**How they work:**
1. **Discovery** — Copilot reads the `name` and `description` from `SKILL.md` frontmatter (~100 tokens)
2. **Loading** — When invoked, Copilot reads the full `SKILL.md` body for step-by-step procedures
3. **Resources** — The skill references templates and docs in its subfolder that get loaded as needed

**What's in ours:**

| Skill | Slash Command | What it does |
|-------|---------------|--------------|
| `api-scaffolding` | `/api-scaffolding` | Scaffolds a new CRUD resource (model + route + test) using templates |
| `db-migration` | `/db-migration` | Creates a numbered migration file with proper SQL conventions |
| `generate-api-docs` | `/generate-api-docs` | Generates API documentation from route handlers |

**Folder structure pattern:**
```
.github/skills/api-scaffolding/
├── SKILL.md                          # Instructions and procedures
└── templates/                        # Bundled assets
    ├── model.ts.template
    ├── route.ts.template
    └── test.ts.template
```

**Key principle:** Skills are self-contained — everything needed to complete the task is bundled in the skill folder. The `name` in frontmatter MUST match the folder name.

---

### 4. `.prompt.md` — Reusable Prompts

**Files:**  
- [`.github/prompts/add-endpoint.prompt.md`](.github/prompts/add-endpoint.prompt.md)  
- [`.github/prompts/review-security.prompt.md`](.github/prompts/review-security.prompt.md)  
- [`.github/prompts/create-test.prompt.md`](.github/prompts/create-test.prompt.md)  

**What they are:** Single-task templates that appear as **slash commands** in chat (alongside skills). They define a focused task with optional tool restrictions and agent routing.

**How they work:**
- Type `/` in chat to see available prompts
- Each prompt can specify which `agent` to use, which `tools` are available, and an `argument-hint` for the user
- They reference project files using Markdown links for context

**What's in ours:**

| Prompt | What it does | Tools |
|--------|-------------|-------|
| `/add-endpoint` | Generates a full CRUD resource (route + model + test + registration) | read, edit, search, execute |
| `/review-security` | Performs a security audit checking for SQL injection, input validation gaps, info leaks | read, search (read-only!) |
| `/create-test` | Generates vitest tests for a given file covering happy paths, errors, edge cases | read, edit, search |

**Prompts vs Skills:**
- **Prompts** = single focused task, no bundled assets
- **Skills** = multi-step workflow with templates/scripts/references

**Key principle:** Each prompt does ONE thing well. The `tools` field restricts what Copilot can do — notice `/review-security` only has `read` and `search` (no `edit`) since a security review shouldn't modify code.

---

### 5. `.agent.md` — Custom Agents

**Files:**  
- [`.github/agents/api-designer.agent.md`](.github/agents/api-designer.agent.md)  
- [`.github/agents/db-specialist.agent.md`](.github/agents/db-specialist.agent.md)  
- [`.github/agents/test-engineer.agent.md`](.github/agents/test-engineer.agent.md)  

**What they are:** Custom personas with specific expertise, tool access, and behavioral constraints. They appear in the **agent picker** dropdown in chat.

**How they work:**
- Select an agent from the dropdown at the top of the chat panel
- Each agent has a focused role and explicitly defined boundaries (what it should and should NOT do)
- The `tools` field controls what capabilities the agent has
- Agents can invoke each other as subagents based on `description` matching

**What's in ours:**

| Agent | Role | Tools | Does NOT do |
|-------|------|-------|-------------|
| `api-designer` | Designs REST endpoints, reviews route handlers | read, search, edit | Database code, tests |
| `db-specialist` | Writes SQL, designs schemas, creates migrations | read, search, edit, execute | Route handlers, tests |
| `test-engineer` | Writes tests, reviews coverage, debugs test failures | read, search, edit, execute | Application source code |

**Key design decisions:**
- Each agent has **clear boundaries** defined as "DO NOT" constraints
- Tool access is **minimal** — agents only get the tools they need
- The `description` includes "Use when..." trigger phrases so parent agents can delegate correctly

**Key principle:** Single role per agent. Constraints are as important as capabilities — defining what an agent should NOT do prevents it from overstepping.

---

## File Hierarchy at a Glance

```
.github/
├── AGENTS.md                                    # 🌍 WORKSPACE INSTRUCTIONS
│                                                #    Always-on project guidelines
│
├── instructions/                                # 📋 FILE-SPECIFIC INSTRUCTIONS
│   ├── typescript.instructions.md               #    → applyTo: **/*.ts
│   ├── api-design.instructions.md               #    → applyTo: src/routes/**
│   └── database.instructions.md                 #    → applyTo: src/db/**
│
├── skills/                                      # 🛠️  SKILLS (slash commands)
│   ├── api-scaffolding/                         #    /api-scaffolding
│   │   ├── SKILL.md                             #    Procedures + discovery
│   │   └── templates/                           #    Bundled assets
│   ├── db-migration/                            #    /db-migration
│   │   ├── SKILL.md
│   │   └── templates/
│   └── generate-api-docs/                       #    /generate-api-docs
│       ├── SKILL.md
│       └── references/
│
├── prompts/                                     # 💬 PROMPTS (slash commands)
│   ├── add-endpoint.prompt.md                   #    /add-endpoint
│   ├── review-security.prompt.md                #    /review-security
│   └── create-test.prompt.md                    #    /create-test
│
└── agents/                                      # 🤖 CUSTOM AGENTS (agent picker)
    ├── api-designer.agent.md                    #    REST API design expert
    ├── db-specialist.agent.md                   #    SQLite/schema expert
    └── test-engineer.agent.md                   #    Testing expert
```

## How They All Work Together

1. **You open a chat** → `AGENTS.md` is automatically loaded, so Copilot knows "this is a TypeScript/Express/SQLite project with these conventions"

2. **You open `src/routes/tasks.ts`** → `typescript.instructions.md` (matches `**/*.ts`) and `api-design.instructions.md` (matches `src/routes/**`) are automatically attached

3. **You type `/add-endpoint comments`** → The prompt tells Copilot exactly what to generate and references existing code for patterns

4. **You select the `db-specialist` agent** → Copilot assumes the database expert persona, only touches database code, and follows SQLite-specific conventions

5. **You type `/api-scaffolding users`** → The skill walks through a multi-step process using its bundled templates to create model, route, and test files

The files layer on top of each other: workspace instructions provide the foundation, file instructions add specificity, and agents/skills/prompts enable focused workflows.
