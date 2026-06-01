import Task from "../models/Task.js";
import AppError from "../utils/AppError.js";

export const createTask = async (taskData, userId) => {
  return Task.create({
    ...taskData,
    userId,
  });
};

export const getUserTasks = async (userId, filters = {}) => {
  return Task.find({
    userId,
    ...filters,
  }).sort({
    createdAt: -1,
  });
};

export const getTaskById = async (taskId, userId) => {
  const task = await Task.findOne({
    _id: taskId,
    userId,
  });

  if (!task) {
    throw new AppError("Task not found", 404);
  }

  return task;
};

export const updateTask = async (taskId, userId, updateData) => {
  const task = await getTaskById(taskId, userId);

  Object.assign(task, updateData);

  await task.save();

  return task;
};

export const deleteTask = async (taskId, userId) => {
  const task = await getTaskById(taskId, userId);

  await task.deleteOne();
};
