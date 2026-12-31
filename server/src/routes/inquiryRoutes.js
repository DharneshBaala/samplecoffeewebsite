import { Router } from "express";
import { Inquiry } from "../models/Inquiry.js";
import { requireAdminKey } from "../middleware/requireAdminKey.js";

const router = Router();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// POST /api/inquiries — public submission from the website contact/reservation form
router.post("/", async (req, res, next) => {
  try {
    const { name, email, inquiryType, preferredDate, guests, message } = req.body || {};

    if (!name || !String(name).trim()) {
      return res.status(400).json({ error: "Please provide your name." });
    }
    if (!email || !EMAIL_RE.test(String(email).trim())) {
      return res.status(400).json({ error: "Please provide a valid email address." });
    }
    if (!message || String(message).trim().length < 10) {
      return res.status(400).json({ error: "Please share at least a short message (10+ characters)." });
    }

    const inquiry = await Inquiry.create({
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      inquiryType: inquiryType || "General Question",
      preferredDate: preferredDate ? String(preferredDate).trim() : "",
      guests: Number(guests) || 2,
      message: String(message).trim(),
    });

    return res.status(201).json({
      id: inquiry._id,
      status: inquiry.status,
      message: "Thank you — our cafe team received your inquiry and will reply within one business day.",
    });
  } catch (err) {
    return next(err);
  }
});

// GET /api/inquiries — protected endpoint for cafe owner/admin tooling
router.get("/", requireAdminKey, async (_req, res, next) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 }).limit(100).lean();
    res.json({ inquiries, count: inquiries.length });
  } catch (err) {
    next(err);
  }
});

export default router;
