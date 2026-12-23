import { rateLimit } from "express-rate-limit";

const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 90,
  standardHeaders: "draft-8",
  legacyHeaders: true,
  message: { error: "Too many requests!!! Please wait" },
});

const uploadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: "draft-8",
  legacyHeaders: true,
  message: { error: "Upload Limit reached. Try again in few minutes." },
});

export { apiLimiter, uploadLimiter };
