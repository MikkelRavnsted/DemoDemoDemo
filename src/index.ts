import express from "express";
import { taskRouter } from "./routes/tasks.js";
import { projectRouter } from "./routes/projects.js";
import { errorHandler } from "./middleware/error-handler.js";
import { requestLogger } from "./middleware/request-logger.js";
import { initDb } from "./db/connection.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(requestLogger);

app.use("/api/tasks", taskRouter);
app.use("/api/projects", projectRouter);

app.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use(errorHandler);

initDb();

app.listen(PORT, () => {
  console.log(`TaskFlow API running on http://localhost:${PORT}`);
});

export { app };
