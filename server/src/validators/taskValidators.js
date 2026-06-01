import { body } from "express-validator";

export const createTaskValidation = [
  body("title").trim().notEmpty().withMessage("Title is required"),

  body("description").optional().isString(),

  body("dueDate")
    .notEmpty()
    .withMessage("Due date is required")
    .isISO8601()
    .withMessage("Invalid date"),

  body("status").optional().isIn(["pending", "in-progress", "done"]),
];

export const updateTaskValidation = [
  body("status").optional().isIn(["pending", "in-progress", "done"]),
];
