import { describe, it, expect, beforeAll } from "vitest";
import { initDb, getDb } from "../src/db/connection";

describe("Tasks", () => {
  beforeAll(() => {
    process.env.DB_PATH = ":memory:";
    initDb();
  });

  it("should create a task in the database", () => {
    const db = getDb();
    db.prepare(
      `INSERT INTO tasks (id, title, status, priority) VALUES (?, ?, ?, ?)`
    ).run("test-1", "My first task", "todo", "medium");

    const task = db.prepare("SELECT * FROM tasks WHERE id = ?").get("test-1") as any;
    expect(task).toBeDefined();
    expect(task.title).toBe("My first task");
    expect(task.status).toBe("todo");
  });

  it("should enforce foreign key constraint for project_id", () => {
    const db = getDb();
    expect(() => {
      db.prepare(
        `INSERT INTO tasks (id, title, status, priority, project_id) VALUES (?, ?, ?, ?, ?)`
      ).run("test-2", "Bad task", "todo", "high", "nonexistent-project");
    }).toThrow();
  });
});
