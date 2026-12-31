import crypto from "node:crypto";

/**
 * Protects private client endpoints (such as reading customer inquiries)
 * using the ADMIN_API_KEY header (`x-admin-api-key`).
 */
export function requireAdminKey(req, res, next) {
  const configuredKey = process.env.ADMIN_API_KEY;
  if (!configuredKey || configuredKey === "change-this-to-a-long-random-secret") {
    return res.status(503).json({
      error: "Admin endpoint disabled until a real ADMIN_API_KEY is configured.",
    });
  }

  const provided = req.get("x-admin-api-key") || "";
  const a = Buffer.from(provided);
  const b = Buffer.from(configuredKey);

  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  return next();
}
