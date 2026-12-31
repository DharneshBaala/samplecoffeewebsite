import mongoose from "mongoose";

const menuItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    category: {
      type: String,
      required: true,
      enum: ["Espresso", "Pour-Over", "Pastries", "Beans"],
    },
    description: { type: String, required: true, trim: true, maxlength: 220 },
    tastingNotes: { type: [String], default: [] },
    price: { type: Number, required: true, min: 0 },
    featured: { type: Boolean, default: false },
    available: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const MenuItem = mongoose.model("MenuItem", menuItemSchema);
