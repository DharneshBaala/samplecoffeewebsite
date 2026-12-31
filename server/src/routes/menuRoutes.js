import { Router } from "express";
import { MenuItem } from "../models/MenuItem.js";

const router = Router();

// GET /api/menu?category=Espresso
router.get("/", async (req, res, next) => {
  try {
    const filter = { available: true };
    const { category } = req.query;

    if (category && category !== "All") {
      filter.category = String(category);
    }

    const items = await MenuItem.find(filter).sort({ featured: -1, category: 1, name: 1 }).lean();
    res.json({ items, count: items.length });
  } catch (err) {
    next(err);
  }
});

export default router;
