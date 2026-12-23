import express from "express";
import {
  getRandomDoodle,
  createDoodle,
  reactToDoodle,
  reportDoodle,
  getStats,
} from "../Controllers/doodleController.js";
import upload from "../Middleware/upload.js";
import { uploadLimiter } from "../Middleware/rateLimiter.js";

const router = express.Router();

router.get("/random", getRandomDoodle);
router.get("/stats", getStats);
router.post("/", uploadLimiter, upload.single("doodle"), createDoodle);
router.post("/:id/react", reactToDoodle);
router.post("/:id/report", reportDoodle);

export default router;
