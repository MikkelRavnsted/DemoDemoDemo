import { Router } from "express";
import { v4 as uuidv4 } from "uuid";
import { getDb } from "../db/connection.js";
import { CreateTaskSchema, UpdateTaskSchema } from "../models/task.js";

export const taskRouter = Router();

// GET /api/tasks - List all tasks with optional filters
taskRouter.get("/", (req, res) => {
  const { status, priority, projectId } = req.query;
  const db = getDb();

  let query = "SELECT * FROM tasks WHERE 1=1";
  const params: Record<string, string> = {};

  if (status) {
    query += " AND status = @status";
    params.status = String(status);
  }
  if (priority) {
    query += " AND priority = @priority";
    params.priority = String(priority);
  }
  if (projectId) {
    query += " AND project_id = @projectId";
    params.projectId = String(projectId);
  }

  query += " ORDER BY created_at DESC";
  const tasks = db.prepare(query).all(params);
  res.json(tasks);
});

// GET /api/tasks/:id - Get a single task
taskRouter.get("/:id", (req, res) => {
  const db = getDb();
  const task = db.prepare("SELECT * FROM tasks WHERE id = ?").get(req.params.id);

  if (!task) {
    res.status(404).json({ error: "Task not found" });
    return;
  }
  res.json(task);
});

// POST /api/tasks - Create a new task
taskRouter.post("/", (req, res) => {
  const result = CreateTaskSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: "Validation failed", details: result.error.issues });
    return;
  }

  const db = getDb();
  const id = uuidv4();
  const { title, description, status, priority, projectId, dueDate } = result.data;

  db.prepare(
    `INSERT INTO tasks (id, title, description, status, priority, project_id, due_date)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).run(id, title, description ?? null, status, priority, projectId ?? null, dueDate ?? null);

  const task = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id);
  res.status(201).json(task);
});

// PATCH /api/tasks/:id - Update a task
taskRouter.patch("/:id", (req, res) => {
  const result = UpdateTaskSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: "Validation failed", details: result.error.issues });
    return;
  }

  const db = getDb();
  const existing = db.prepare("SELECT * FROM tasks WHERE id = ?").get(req.params.id);
  if (!existing) {
    res.status(404).json({ error: "Task not found" });
    return;
  }

  const updates = result.data;
  const fields = Object.entries(updates)
    .filter(([, v]) => v !== undefined)
    .map(([k]) => `${k === "projectId" ? "project_id" : k === "dueDate" ? "due_date" : k} = @${k}`);

  if (fields.length > 0) {
    fields.push("updated_at = datetime('now')");
    db.prepare(`UPDATE tasks SET ${fields.join(", ")} WHERE id = @id`).run({
      ...updates,
      id: req.params.id,
    });
  }

  const task = db.prepare("SELECT * FROM tasks WHERE id = ?").get(req.params.id);
  res.json(task);
});

// DELETE /api/tasks/:id - Delete a task
taskRouter.delete("/:id", (req, res) => {
  const db = getDb();
  const result = db.prepare("DELETE FROM tasks WHERE id = ?").run(req.params.id);

  if (result.changes === 0) {
    res.status(404).json({ error: "Task not found" });
    return;
  }
  res.status(204).send();
});
