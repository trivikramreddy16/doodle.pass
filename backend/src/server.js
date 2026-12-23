import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { apiLimiter } from "../Middleware/rateLimiter.js";
import connectDB from "../config/db.js";
import router from "../Routes/doodleRoutes.js";

dotenv.config({ path: "./backend/.env" });
const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.ORIGIN_URL || "http://localhost:5173",
  }),
);

app.use(express.json({ limit: "1 mb" }));
app.use(express.urlencoded({ extended: true }));
app.set("trust proxy", 1);
app.use("/api", apiLimiter);

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Doodle API is running",
  });
});

app.use("/api/doodles", router);

app.use((err, req, res, next) => {
  if (err?.code === "LIMIT_FILE_SIZE") {
    return res.status(413).json({ error: "Doodle image exceeds 2 MB limit" });
  }
  if (err?.message?.includes("Only PNG, JPEG, and WebP")) {
    return res.status(400).json({ error: err.message });
  }
  console.error(err);
  return res.status(500).json({ error: "Internal server error" });
});

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Backend listeing on PORT: ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to start server:", err);
    process.exit(1);
  });
