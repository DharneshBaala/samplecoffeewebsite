import mongoose from "mongoose";

// Cache connection across warm serverless invocations (e.g., Vercel Functions)
const globalCache = globalThis.__mongooseCache || { conn: null, promise: null };
globalThis.__mongooseCache = globalCache;

export async function connectDatabase(mongoUri = process.env.MONGODB_URI) {
  if (!mongoUri) {
    throw new Error("MONGODB_URI is not defined. Configure it in .env or hosting env vars.");
  }

  if (globalCache.conn && mongoose.connection.readyState === 1) {
    return globalCache.conn;
  }

  mongoose.set("strictQuery", true);

  if (!globalCache.promise) {
    globalCache.promise = mongoose
      .connect(mongoUri, {
        serverSelectionTimeoutMS: 8000,
        maxPoolSize: 5,
      })
      .then((m) => {
        console.log(`[db] Connected to MongoDB: ${m.connection.name}`);
        return m;
      })
      .catch((err) => {
        globalCache.promise = null;
        throw err;
      });
  }

  globalCache.conn = await globalCache.promise;
  return globalCache.conn;
}
