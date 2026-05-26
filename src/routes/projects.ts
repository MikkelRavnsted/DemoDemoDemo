import { Router } from "express";
import { v4 as uuidv4 } from "uuid";
import { getDb } from "../db/connection.js";
import { CreateProjectSchema, UpdateProjectSchema } from "../models/project.js";

export const projectRouter = Router();

// GET /api/projects - List all projects
projectRouter.get("/", (_req, res) => {
  const db = getDb();
  const projects = db.prepare("SELECT * FROM projects ORDER BY created_at DESC").all();
  res.json(projects);
});

// GET /api/projects/:id - Get a single project with its tasks
projectRouter.get("/:id", (req, res) => {
  const db = getDb();
  const project = db.prepare("SELECT * FROM projects WHERE id = ?").get(req.params.id);

  if (!project) {
    res.status(404).json({ error: "Project not found" });
    return;
  }

  const tasks = db.prepare("SELECT * FROM tasks WHERE project_id = ?").all(req.params.id);
  res.json({ ...project, tasks });
});

// POST /api/projects - Create a new project
projectRouter.post("/", (req, res) => {
  const result = CreateProjectSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: "Validation failed", details: result.error.issues });
    return;
  }

  const db = getDb();
  const id = uuidv4();
  const { name, description } = result.data;

  db.prepare(
    `INSERT INTO projects (id, name, description) VALUES (?, ?, ?)`
  ).run(id, name, description ?? null);

  const project = db.prepare("SELECT * FROM projects WHERE id = ?").get(id);
  res.status(201).json(project);
});

// PATCH /api/projects/:id - Update a project
projectRouter.patch("/:id", (req, res) => {
  const result = UpdateProjectSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: "Validation failed", details: result.error.issues });
    return;
  }

  const db = getDb();
  const existing = db.prepare("SELECT * FROM projects WHERE id = ?").get(req.params.id);
  if (!existing) {
    res.status(404).json({ error: "Project not found" });
    return;
  }

  const updates = result.data;
  const fields = Object.entries(updates)
    .filter(([, v]) => v !== undefined)
    .map(([k]) => `${k} = @${k}`);

  if (fields.length > 0) {
    fields.push("updated_at = datetime('now')");
    db.prepare(`UPDATE projects SET ${fields.join(", ")} WHERE id = @id`).run({
      ...updates,
      id: req.params.id,
    });
  }

  const project = db.prepare("SELECT * FROM projects WHERE id = ?").get(req.params.id);
  res.json(project);
});

// DELETE /api/projects/:id - Delete a project
projectRouter.delete("/:id", (req, res) => {
  const db = getDb();
  const result = db.prepare("DELETE FROM projects WHERE id = ?").run(req.params.id);

  if (result.changes === 0) {
    res.status(404).json({ error: "Project not found" });
    return;
  }
  res.status(204).send();
});
