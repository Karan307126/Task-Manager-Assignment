import asyncHandler from "../utils/asyncHandler.js";

import {
  createTask,
  getUserTasks,
  updateTask,
  deleteTask,
} from "../services/taskService.js";

export const createTaskController = asyncHandler(async (req, res) => {
  const task = await createTask(req.body, req.user._id);

  res.status(201).json({
    success: true,
    task,
  });
});

export const getTasksController = asyncHandler(async (req, res) => {
  const filters = {};

  if (req.query.status) {
    filters.status = req.query.status;
  }

  const tasks = await getUserTasks(req.user._id, filters);

  res.status(200).json({
    success: true,
    count: tasks.length,
    tasks,
  });
});

export const updateTaskController = asyncHandler(async (req, res) => {
  const task = await updateTask(req.params.id, req.user._id, req.body);

  res.status(200).json({
    success: true,
    task,
  });
});

export const deleteTaskController = asyncHandler(async (req, res) => {
  await deleteTask(req.params.id, req.user._id);

  res.status(200).json({
    success: true,
    message: "Task deleted successfully",
  });
});
