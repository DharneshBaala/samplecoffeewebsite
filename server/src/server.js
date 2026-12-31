import "dotenv/config";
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
const PORT = Number(process.env.PORT) || 5000;

const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      // Allow server-to-server tools (no Origin header) and explicitly listed frontend domains
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} is not allowed by CORS`));
    },
  })
);
app.use(express.json({ limit: "100kb" }));

const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many submissions from this IP. Please try again in 15 minutes." },
});

app.get("/api/health", (_req, res) => {
  const dbReady = mongoose.connection.readyState === 1;
  res.status(dbReady ? 200 : 503).json({
    status: dbReady ? "ok" : "degraded",
    service: "roast-and-ritual-api",
    database: dbReady ? "connected" : "disconnected",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/menu", menuRoutes);
app.use("/api/inquiries", inquiryLimiter, inquiryRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use(errorHandler);

async function start() {
  try {
    await connectDatabase(process.env.MONGODB_URI);
  } catch (err) {
    console.warn(`[startup] MongoDB unavailable (${err.message}). Starting in health-degraded mode.`);
  }

  app.listen(PORT, () => {
    console.log(`[server] Roast & Ritual API listening on http://localhost:${PORT}`);
  });
}

start();
