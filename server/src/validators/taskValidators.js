import { body } from "express-validator";

export const createTaskValidation = [
  body("title").trim().notEmpty().withMessage("Title is required"),

  body("dueDate").notEmpty().withMessage("Due date required"),

  body("status").optional().isIn(["pending", "in-progress", "done"]),
];

export const updateTaskValidation = [
  body("status").optional().isIn(["pending", "in-progress", "done"]),
];
