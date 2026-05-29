import { Router, type IRouter } from "express";
import healthRouter from "./health";
import tasksRouter from "./tasks";
import eventsRouter from "./events";

const router: IRouter = Router();

router.use(healthRouter);
router.use(tasksRouter);
router.use(eventsRouter);

export default router;
