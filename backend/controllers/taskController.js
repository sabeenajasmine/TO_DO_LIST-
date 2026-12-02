
import Task from "../models/task.js";
import { Worker } from "worker_threads";

// GET - Display all tasks
export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// POST - Add a new task
export const addTask = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        message: "Task title is required"
      });
    }

    const task = await Task.create({
      title: title.trim(),
      description: description || ""
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};

// PUT - Update a task
export const updateTask = async (req, res) => {
  try {
    const { title, description, completed } = req.body;

    const updates = {};

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({
          message: "Task title cannot be empty"
        });
      }
      updates.title = title.trim();
    }

    if (description !== undefined) {
      updates.description = description;
    }

    if (completed !== undefined) {
      updates.completed = completed;
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,
        runValidators: true
      }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json(task);
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};

// DELETE - Delete a task
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json({
      message: "Task deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};

// GET - Analyze tasks using Worker Thread
export const analyzeTasks = async (req, res) => {
  try {
    const tasks = await Task.find().lean();

    const worker = new Worker(
      new URL("../workers/testworker.js", import.meta.url),
      {
        workerData: tasks
      }
    );

    worker.on("message", (result) => {
      res.status(200).json(result);
    });

    worker.on("error", (error) => {
      if (!res.headersSent) {
        res.status(500).json({
          message: error.message
        });
      }
    });

    worker.on("exit", (code) => {
      if (code !== 0 && !res.headersSent) {
        res.status(500).json({
          message: "Worker thread stopped unexpectedly"
        });
      }
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

