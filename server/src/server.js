import "dotenv/config";
import app from "./app.js";
import { connectDatabase } from "./config/db.js";

const PORT = Number(process.env.PORT) || 5000;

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
