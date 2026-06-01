import express from "express";
import User from "../models/User.js";
import Task from "../models/Task.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const userCount = await User.countDocuments();

  const taskCount = await Task.countDocuments();

  res.json({
    userCount,
    taskCount,
  });
});

export default router;
