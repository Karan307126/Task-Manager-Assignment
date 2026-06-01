import express from "express";

import { register, login, getMe } from "../controllers/authController.js";

import {
  registerValidation,
  loginValidation,
} from "../validators/authValidators.js";

import validateRequest from "../middleware/validateRequest.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerValidation, validateRequest, register);

router.post("/login", loginValidation, validateRequest, login);

router.get("/me", authMiddleware, getMe);

export default router;
