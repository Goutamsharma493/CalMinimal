import { Router, type IRouter } from "express";
import { eq, count } from "drizzle-orm";
import { db, tasksTable } from "@workspace/db";
import {
  ListTasksResponse,
  CreateTaskBody,
  UpdateTaskParams,
  UpdateTaskBody,
  UpdateTaskResponse,
  DeleteTaskParams,
  GetSummaryResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/tasks", async (req, res): Promise<void> => {
  const tasks = await db.select().from(tasksTable).orderBy(tasksTable.createdAt);
  res.json(ListTasksResponse.parse(tasks));
});

router.post("/tasks", async (req, res): Promise<void> => {
  const parsed = CreateTaskBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid task body");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [task] = await db.insert(tasksTable).values(parsed.data).returning();
  res.status(201).json(UpdateTaskResponse.parse(task));
});

router.patch("/tasks/:id", async (req, res): Promise<void> => {
  const params = UpdateTaskParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateTaskBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid task update body");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [task] = await db
    .update(tasksTable)
    .set(parsed.data)
    .where(eq(tasksTable.id, params.data.id))
    .returning();

  if (!task) {
    res.status(404).json({ error: "Task not found" });
    return;
  }

  res.json(UpdateTaskResponse.parse(task));
});

router.delete("/tasks/:id", async (req, res): Promise<void> => {
  const params = DeleteTaskParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [task] = await db
    .delete(tasksTable)
    .where(eq(tasksTable.id, params.data.id))
    .returning();

  if (!task) {
    res.status(404).json({ error: "Task not found" });
    return;
  }

  res.sendStatus(204);
});

router.get("/summary", async (_req, res): Promise<void> => {
  const { eventsTable } = await import("@workspace/db");

  const [taskStats] = await db
    .select({
      total: count(),
    })
    .from(tasksTable);

  const [completedStats] = await db
    .select({ total: count() })
    .from(tasksTable)
    .where(eq(tasksTable.completed, true));

  const [eventStats] = await db.select({ total: count() }).from(eventsTable);

  const summary = {
    totalTasks: taskStats?.total ?? 0,
    completedTasks: completedStats?.total ?? 0,
    pendingTasks: (taskStats?.total ?? 0) - (completedStats?.total ?? 0),
    upcomingEvents: eventStats?.total ?? 0,
  };

  res.json(GetSummaryResponse.parse(summary));
});

export default router;
