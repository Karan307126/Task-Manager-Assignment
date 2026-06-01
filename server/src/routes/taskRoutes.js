import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import validateRequest from "../middleware/validateRequest.js";

import {
  createTaskValidation,
  updateTaskValidation,
} from "../validators/taskValidators.js";

import {
  createTaskController,
  getTasksController,
  updateTaskController,
  deleteTaskController,
} from "../controllers/taskController.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", getTasksController);

router.post("/", createTaskValidation, validateRequest, createTaskController);

router.put("/:id", updateTaskValidation, validateRequest, updateTaskController);

router.delete("/:id", deleteTaskController);

export default router;
