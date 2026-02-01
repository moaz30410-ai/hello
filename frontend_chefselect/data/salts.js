export const CORE_SALTS_ARRAY = [
  {
    id: 137,
    sku: "SLT-PNK-137",
    name: "Himalayan Pink Salt (Lahori Namak)",
    brand: "UNANI HERITAGE",
    slug: "himalayan-pink-salt",
    category: "Salts",
    form: "Rock/Granules",
    tags: ["minerals", "cooking", "wellness"],
    
    // Pricing Logic (Based on 500g default)
    unitType: "g",
    mrpPerUnit: 0.36, // 180 / 500g
    discountPercent: 33,
    weightOptions: [500, 1000, 2000, 5000],
    defaultWeight: 500,
    
    stock: 200,
    inStock: true,
    rating: 4.9,
    ratingCount: 420,
    isBestSeller: true,
    isFeatured: true,
    
    gallery: [
      "/images/pink-salt-1.jpg",
      "/images/pink-salt-2.jpg",
      "/images/pink-salt-3.jpg"
    ],

    description: "Sourced directly from the Khewra mines, this unrefined Himalayan Pink Salt contains over 84 essential trace minerals. Unlike processed table salt, it helps maintain pH balance, provides natural electrolytes, and is the purest salt available on earth.",

    benefits: [
      "Contains 84+ Essential Trace Minerals",
      "Naturally improves digestion and metabolism",
      "Helps regulate body's pH balance and hydration",
      "Reduces muscle cramps and supports bone health",
      "100% Unrefined and free from anti-caking agents"
    ],

    usage: [
      { title: "Culinary", icon: "fas fa-utensils", text: "Use as a healthier replacement for table salt in all daily cooking." },
      { title: "Detox Bath", icon: "fas fa-bath", text: "Add to warm bath water to soothe sore muscles and detoxify skin." }
    ],

    nutritionDetails: [
      { label: "Sodium", value: "368mg", icon: "fas fa-vial" },
      { label: "Magnesium", value: "1.06mg", icon: "fas fa-atom" },
      { label: "Potassium", value: "2.8mg", icon: "fas fa-bolt" }
    ]
  },
  {
    id: 138,
    sku: "SLT-BLK-138",
    name: "Black Salt (Kala Namak)",
    brand: "UNANI HERITAGE",
    slug: "black-salt-whole",
    category: "Salts",
    form: "Rock/Chunks",
    tags: ["digestion", "gas-relief", "stomach"],
    
    unitType: "g",
    mrpPerUnit: 0.40, // 200 / 500g
    discountPercent: 25,
    weightOptions: [250, 500, 1000],
    defaultWeight: 500,
    
    stock: 150,
    inStock: true,
    rating: 4.8,
    ratingCount: 310,
    isBestSeller: true,
    isFeatured: false,
    
    gallery: ["/images/black-salt-1.jpg", "/images/black-salt-2.jpg", "/images/black-salt-3.jpg"],

    description: "A traditional volcanic rock salt used extensively in Unani and Ayurvedic medicine. Known for its distinct sulfurous aroma, Kala Namak is a powerhouse for digestive health, instantly relieving bloating and acidity.",

    benefits: [
      "Instant relief from gas, bloating, and flatulence",
      "Effective in neutralizing stomach acidity",
      "Provides a cooling effect on the digestive tract",
      "Enhances the flavor of fruits, salads, and chaats",
      "Helps in cleansing the tongue and improving taste"
    ],

    usage: [
      { title: "Digestive Aid", icon: "fas fa-glass-water", text: "Mix a pinch in warm water or lassi after meals for digestion." },
      { title: "Seasoning", icon: "fas fa-pepper-hot", text: "Grind and sprinkle over salads for a tangy, savory kick." }
    ],

    nutritionDetails: [
      { label: "Sulfur", value: "Present", icon: "fas fa-wind" },
      { label: "Sodium", value: "High", icon: "fas fa-vial" },
      { label: "Greigite", value: "Present", icon: "fas fa-microscope" }
    ]
  },
  {
    id: 139,
    sku: "SLT-ALM-139",
    name: "Alum (Phitkari)",
    brand: "UNANI HERITAGE",
    slug: "alum-white",
    category: "Salts",
    form: "Translucent Rock",
    tags: ["antiseptic", "water-purifier", "shaving"],
    
    unitType: "g",
    mrpPerUnit: 0.30, // 150 / 500g
    discountPercent: 33,
    weightOptions: [250, 500, 1000],
    defaultWeight: 500,
    
    stock: 120,
    inStock: true,
    rating: 4.7,
    ratingCount: 155,
    isBestSeller: false,
    isFeatured: false,
    
    gallery: ["/images/alum-1.jpg", "/images/alum-2.jpg", "/images/alum-3.jpg"],

    description: "Traditional crystalline Alum blocks. Highly versatile, it acts as a natural antiseptic after shaving, a water purifier, and a natural astringent for skin tightening.",

    benefits: [
      "Natural antiseptic and aftershave to heal minor cuts",
      "Powerful astringent for natural skin tightening",
      "Helps purify water by settling impurities",
      "Effectively reduces foot odor and body odor",
      "Traditional remedy for strengthening loose teeth"
    ],

    usage: [
      { title: "Aftershave", icon: "fas fa-razor", text: "Rub the wet stone gently on the face after shaving to kill bacteria." },
      { title: "Deodorant", icon: "fas fa-spray-can", text: "Apply to underarms as a fragrance-free natural deodorant." }
    ],

    nutritionDetails: [
      { label: "Composition", value: "100% Alum", icon: "fas fa-gem" },
      { label: "Edible", value: "Non-digestible", icon: "fas fa-ban" }
    ]
  },
  {
    id: 140,
    sku: "SLT-EPS-140",
    name: "Epsom Salt (Magnesium Sulfate)",
    brand: "UNANI HERITAGE",
    slug: "epsom-salt",
    category: "Salts",
    form: "Small Crystals",
    tags: ["muscle-pain", "bath-soak", "relaxation"],
    
    unitType: "g",
    mrpPerUnit: 0.56, // 280 / 500g
    discountPercent: 28,
    weightOptions: [500, 1000, 2000],
    defaultWeight: 500,
    
    stock: 80,
    inStock: true,
    rating: 4.8,
    ratingCount: 98,
    isBestSeller: false,
    isFeatured: true,
    
    gallery: ["/images/epsom-salt-1.jpg", "/images/epsom-salt-2.jpg", "/images/epsom-salt-3.jpg"],

    description: "Pure therapeutic grade Magnesium Sulfate. Epsom salt is primarily used for its high magnesium content which is absorbed through the skin to relax muscles and reduce systemic stress.",

    benefits: [
      "Ultimate muscle relaxant for post-workout recovery",
      "Relieves joint pain and internal inflammation",
      "Reduces stress and promotes better sleep quality",
      "Detoxifies the body through skin absorption",
      "Perfect remedy for tired, swollen, or sore feet"
    ],

    usage: [
      { title: "Foot Soak", icon: "fas fa-shoe-prints", text: "Add half a cup to a basin of warm water and soak feet for 20 mins." },
      { title: "Garden Use", icon: "fas fa-seedling", text: "Can also be used as a magnesium boost for household plants." }
    ],

    nutritionDetails: [
      { label: "Magnesium", value: "10%", icon: "fas fa-atom" },
      { label: "Sulfur", value: "13%", icon: "fas fa-vial" }
    ]
  }
];