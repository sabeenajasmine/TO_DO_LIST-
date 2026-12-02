
import express from "express";

import {
  getTasks,
  addTask,
  updateTask,
  deleteTask,
  analyzeTasks
} from "../controllers/taskController.js";

const router = express.Router();

// Worker analysis
router.get("/analyze", analyzeTasks);

// CRUD routes
router.get("/", getTasks);
router.post("/", addTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

export default router;
