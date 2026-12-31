import "dotenv/config";
import mongoose from "mongoose";
import { connectDatabase } from "./config/db.js";
import { MenuItem } from "./models/MenuItem.js";

const SEED_ITEMS = [
  {
    name: "Velvet Flat White",
    category: "Espresso",
    description: "Double ristretto of our seasonal house blend folded into micro-textured whole or oat milk.",
    tastingNotes: ["Dark Cocoa", "Toasted Almond"],
    price: 4.75,
    featured: true,
  },
  {
    name: "Cardamom Cortado",
    category: "Espresso",
    description: "Equal parts bright espresso and silky steamed milk finished with freshly ground green cardamom.",
    tastingNotes: ["Warm Spice", "Brown Sugar"],
    price: 4.5,
    featured: false,
  },
  {
    name: "Espresso Tonic",
    category: "Espresso",
    description: "Chilled single-origin espresso layered over botanical tonic water and expressed orange peel.",
    tastingNotes: ["Citrus Zest", "Caramel"],
    price: 5.5,
    featured: true,
  },
  {
    name: "Ethiopia Yirgacheffe V60",
    category: "Pour-Over",
    description: "Hand-poured washed heirloom lot brewed to order in a glass V60 carafe for clarity and sweetness.",
    tastingNotes: ["Jasmine", "White Peach", "Bergamot"],
    price: 6.25,
    featured: true,
  },
  {
    name: "Colombia Huila Kalita",
    category: "Pour-Over",
    description: "Medium-light roast from smallholder growers in southern Huila with a syrupy, balanced finish.",
    tastingNotes: ["Red Apple", "Honey", "Hazelnut"],
    price: 6.0,
    featured: false,
  },
  {
    name: "Brown Butter Croissant",
    category: "Pastries",
    description: "72-hour laminated sourdough pastry baked in small batches each morning until deeply golden.",
    tastingNotes: ["Cultured Butter", "Flaky"],
    price: 4.95,
    featured: false,
  },
  {
    name: "Pistachio & Rose Morning Bun",
    category: "Pastries",
    description: "Swirled croissant dough dusted with citrus sugar, crushed roasted pistachios, and light rose glaze.",
    tastingNotes: ["Pistachio", "Orange Blossom"],
    price: 5.5,
    featured: true,
  },
  {
    name: "House Ritual Blend (250g)",
    category: "Beans",
    description: "Our signature whole-bean espresso blend from Brazil and Guatemala, roasted every Tuesday.",
    tastingNotes: ["Milk Chocolate", "Roasted Fig"],
    price: 17.5,
    featured: true,
  },
  {
    name: "Kenya Nyeri SL28 (250g)",
    category: "Beans",
    description: "Limited micro-lot filter roast celebrated for vibrant blackcurrant acidity and cane sugar body.",
    tastingNotes: ["Blackcurrant", "Hibiscus"],
    price: 21.0,
    featured: false,
  },
];

async function runSeed() {
  try {
    await connectDatabase(process.env.MONGODB_URI);

    for (const item of SEED_ITEMS) {
      await MenuItem.findOneAndUpdate(
        { name: item.name },
        { $set: item },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
    }

    console.log(`[seed] Upserted ${SEED_ITEMS.length} menu items.`);
  } catch (err) {
    console.error("[seed] Failed:", err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

runSeed();
