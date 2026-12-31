import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import mongoose from "mongoose";
import { connectDatabase } from "./config/db.js";
import menuRoutes from "./routes/menuRoutes.js";
import inquiryRoutes from "./routes/inquiryRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

// Trust single proxy hop (Vercel / Render / Railway) so rate-limiting uses real client IP
app.set("trust proxy", 1);

const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      // Allow same-origin / server-to-server requests (no Origin) and explicitly listed domains
      if (!origin || allowedOrigins.includes("*") || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} is not allowed by CORS`));
    },
  })
);
app.use(express.json({ limit: "100kb" }));

// Ensure database connection is ready before hitting routes (serverless-safe cached connect)
async function ensureDatabase(_req, res, next) {
  try {
    await connectDatabase();
    return next();
  } catch (err) {
    console.error("[db] Connection failed:", err.message);
    return res.status(503).json({
      error: "Database temporarily unavailable. Please try again shortly.",
    });
  }
}

const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many submissions from this IP. Please try again in 15 minutes." },
});

app.get("/api/health", async (_req, res) => {
  try {
    if (mongoose.connection.readyState !== 1 && process.env.MONGODB_URI) {
      await connectDatabase();
    }
  } catch (err) {
    console.warn("[health] DB check failed:", err.message);
  }

  const dbReady = mongoose.connection.readyState === 1;
  res.status(dbReady ? 200 : 503).json({
    status: dbReady ? "ok" : "degraded",
    service: "roast-and-ritual-api",
    database: dbReady ? "connected" : "disconnected",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/menu", ensureDatabase, menuRoutes);
app.use("/api/inquiries", inquiryLimiter, ensureDatabase, inquiryRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use(errorHandler);

export default app;
