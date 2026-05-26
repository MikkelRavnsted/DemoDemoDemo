import { z } from "zod";

export const TaskStatus = z.enum(["todo", "in-progress", "done"]);
export const TaskPriority = z.enum(["low", "medium", "high"]);

export const CreateTaskSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  status: TaskStatus.default("todo"),
  priority: TaskPriority.default("medium"),
  projectId: z.string().uuid().optional(),
  dueDate: z.string().datetime().optional(),
});

export const UpdateTaskSchema = CreateTaskSchema.partial();

export interface Task {
  id: string;
  title: string;
  description: string | null;
  status: "todo" | "in-progress" | "done";
  priority: "low" | "medium" | "high";
  projectId: string | null;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
}
