// Mirrors server/src/seed.js so static previews (e.g., GitHub Pages) stay identical to MongoDB seed data.
export const FALLBACK_MENU_ITEMS = [
  {
    _id: "seed-1",
    name: "Velvet Flat White",
    category: "Espresso",
    description:
      "Double ristretto of our seasonal house blend folded into micro-textured whole or oat milk.",
    tastingNotes: ["Dark Cocoa", "Toasted Almond"],
    price: 4.75,
    featured: true,
  },
  {
    _id: "seed-2",
    name: "Cardamom Cortado",
    category: "Espresso",
    description:
      "Equal parts bright espresso and silky steamed milk finished with freshly ground green cardamom.",
    tastingNotes: ["Warm Spice", "Brown Sugar"],
    price: 4.5,
    featured: false,
  },
  {
    _id: "seed-3",
    name: "Espresso Tonic",
    category: "Espresso",
    description:
      "Chilled single-origin espresso layered over botanical tonic water and expressed orange peel.",
    tastingNotes: ["Citrus Zest", "Caramel"],
    price: 5.5,
    featured: true,
  },
  {
    _id: "seed-4",
    name: "Ethiopia Yirgacheffe V60",
    category: "Pour-Over",
    description:
      "Hand-poured washed heirloom lot brewed to order in a glass V60 carafe for clarity and sweetness.",
    tastingNotes: ["Jasmine", "White Peach", "Bergamot"],
    price: 6.25,
    featured: true,
  },
  {
    _id: "seed-5",
    name: "Colombia Huila Kalita",
    category: "Pour-Over",
    description:
      "Medium-light roast from smallholder growers in southern Huila with a syrupy, balanced finish.",
    tastingNotes: ["Red Apple", "Honey", "Hazelnut"],
    price: 6.0,
    featured: false,
  },
  {
    _id: "seed-6",
    name: "Brown Butter Croissant",
    category: "Pastries",
    description:
      "72-hour laminated sourdough pastry baked in small batches each morning until deeply golden.",
    tastingNotes: ["Cultured Butter", "Flaky"],
    price: 4.95,
    featured: false,
  },
  {
    _id: "seed-7",
    name: "Pistachio & Rose Morning Bun",
    category: "Pastries",
    description:
      "Swirled croissant dough dusted with citrus sugar, crushed roasted pistachios, and light rose glaze.",
    tastingNotes: ["Pistachio", "Orange Blossom"],
    price: 5.5,
    featured: true,
  },
  {
    _id: "seed-8",
    name: "House Ritual Blend (250g)",
    category: "Beans",
    description:
      "Our signature whole-bean espresso blend from Brazil and Guatemala, roasted every Tuesday.",
    tastingNotes: ["Milk Chocolate", "Roasted Fig"],
    price: 17.5,
    featured: true,
  },
  {
    _id: "seed-9",
    name: "Kenya Nyeri SL28 (250g)",
    category: "Beans",
    description:
      "Limited micro-lot filter roast celebrated for vibrant blackcurrant acidity and cane sugar body.",
    tastingNotes: ["Blackcurrant", "Hibiscus"],
    price: 21.0,
    featured: false,
  },
];

export const MENU_CATEGORIES = ["All", "Espresso", "Pour-Over", "Pastries", "Beans"];
