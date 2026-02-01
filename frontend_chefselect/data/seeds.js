export const SEEDS_KERNELS_ARRAY = [
  {
    id: 141,
    sku: "SKN-PUM-141",
    name: "Maghaz Kaddu (Pumpkin Seeds)",
    brand: "UNANI HERITAGE",
    slug: "pumpkin-seeds-raw",
    category: "Kernels",
    form: "Whole Kernels",
    tags: ["zinc-rich", "prostate-health", "sleep"],
    unitType: "g",
    mrpPerUnit: 4.40, // 1100 / 250g
    discountPercent: 22,
    weightOptions: [100, 250, 500, 1000],
    defaultWeight: 250,
    stock: 65,
    inStock: true,
    rating: 4.8,
    ratingCount: 215,
    isBestSeller: true,
    isFeatured: true,
    gallery: ["/images/pumpkin-seeds-1.jpg", "/images/pumpkin-seeds-2.jpg", "/images/pumpkin-seeds-3.jpg"],
    description: "Premium AAA grade raw pumpkin kernels. These are a dense source of natural zinc and magnesium, essential for hormonal balance, heart health, and promoting restorative sleep.",
    benefits: [
      "Naturally high in Zinc for immune support",
      "Supports healthy prostate and hormonal function",
      "Improves sleep quality via natural tryptophan",
      "Rich in Magnesium for bone and heart health",
      "Raw and unsalted for maximum nutritional value"
    ],
    usage: [
      { title: "Daily Snack", icon: "fas fa-utensils", text: "Eat a handful (approx 30g) raw or lightly dry-roasted daily." },
      { title: "Topping", icon: "fas fa-bowl-food", text: "Sprinkle over salads, yogurt, or oatmeal for added crunch." }
    ],
    nutritionDetails: [
      { label: "Zinc", value: "7.5mg", icon: "fas fa-shield-halved" },
      { label: "Magnesium", value: "590mg", icon: "fas fa-atom" },
      { label: "Protein", value: "30g", icon: "fas fa-dna" }
    ]
  },
  {
    id: 142,
    sku: "SKN-BSL-142",
    name: "Tukh-e-Rehan (Basil Seeds)",
    brand: "UNANI HERITAGE",
    slug: "basil-seeds-raw",
    category: "Seeds",
    form: "Whole Seeds",
    tags: ["cooling", "digestion", "weight-loss"],
    unitType: "g",
    mrpPerUnit: 1.80, // 450 / 250g
    discountPercent: 22,
    weightOptions: [100, 250, 500],
    defaultWeight: 250,
    stock: 120,
    inStock: true,
    rating: 4.7,
    ratingCount: 156,
    isBestSeller: false,
    isFeatured: false,
    gallery: ["/images/basil-seeds-1.jpg", "/images/basil-seeds-2.jpg", "/images/basil-seeds-3.jpg"],
    description: "100% pure Basil seeds, often called Sabja. These seeds are a powerful natural coolant and are highly effective for weight management and soothing digestive acidity.",
    benefits: [
      "Natural body coolant ideal for summer heat",
      "Relieves stomach acidity and heartburn",
      "Aids in weight management by promoting fullness",
      "Extremely high fiber content for gut health",
      "Traditional detoxifier for the stomach"
    ],
    usage: [
      { title: "Soaking", icon: "fas fa-droplet", text: "Soak 1 tsp in water for 15 mins until they gelatinize before use." }
    ],
    nutritionDetails: [
      { label: "Fiber", value: "80g", icon: "fas fa-leaf" },
      { label: "Calcium", value: "240mg", icon: "fas fa-bone" }
    ]
  },
  {
    id: 143,
    sku: "SKN-ISP-143",
    name: "Ispaghol (Psyllium Husk)",
    brand: "UNANI HERITAGE",
    slug: "ispaghol-husk",
    category: "Seeds",
    form: "Husk/Flakes",
    tags: ["digestion", "cholesterol", "fiber"],
    unitType: "g",
    mrpPerUnit: 2.00, // 500 / 250g
    discountPercent: 20,
    weightOptions: [100, 250, 500],
    defaultWeight: 250,
    stock: 150,
    inStock: true,
    rating: 4.9,
    ratingCount: 540,
    isBestSeller: true,
    isFeatured: true,
    gallery: ["/images/ispaghol-1.jpg", "/images/ispaghol-2.jpg", "/images/ispaghol-3.jpg"],
    description: "Pure, high-grade Psyllium Husk. A gentle yet effective source of soluble fiber that supports digestive regularity, helps manage cholesterol, and stabilizes blood sugar levels.",
    benefits: [
      "Promotes digestive regularity and gut health",
      "Clinically shown to help lower LDL cholesterol",
      "Aids weight loss by increasing satiety",
      "Gently soothes the intestinal lining",
      "Regulates blood sugar levels after meals"
    ],
    usage: [
      { title: "Daily Intake", icon: "fas fa-glass-water", text: "Mix 1 tbsp in a large glass of water and drink immediately." }
    ],
    nutritionDetails: [
      { label: "Soluble Fiber", value: "6g", icon: "fas fa-circle-nodes" },
      { label: "Iron", value: "0.9mg", icon: "fas fa-vial" }
    ]
  },
  {
    id: 144,
    sku: "SKN-CHM-144",
    name: "Char Maghaz (Four Kernels Mix)",
    brand: "UNANI HERITAGE",
    slug: "char-maghaz-mix",
    category: "Kernels",
    form: "Whole Kernels",
    tags: ["brain-health", "energy", "nutrition"],
    unitType: "g",
    mrpPerUnit: 4.80, // 1200 / 250g
    discountPercent: 25,
    weightOptions: [250, 500, 1000],
    defaultWeight: 250,
    stock: 40,
    inStock: true,
    rating: 4.8,
    ratingCount: 92,
    isBestSeller: true,
    isFeatured: false,
    gallery: ["/images/char-maghaz-1.jpg", "/images/char-maghaz-2.jpg", "/images/char-maghaz-3.jpg"],
    description: "A traditional Unani blend of four potent kernels: Melon, Watermelon, Pumpkin, and Cucumber. This 'Elite Brain Food' is designed to boost memory, focus, and nervous system health.",
    benefits: [
      "Powerful brain tonic for memory and focus",
      "Rich in Omega-3 and Healthy Omega Fats",
      "High-quality plant protein source",
      "Supports and strengthens the nervous system",
      "Traditional restorative tonic for mental fatigue"
    ],
    usage: [
      { title: "Traditional Mix", icon: "fas fa-mortar-pestle", text: "Grind with almonds and misri for a classic brain tonic." }
    ],
    nutritionDetails: [
      { label: "Protein", value: "28g", icon: "fas fa-dna" },
      { label: "Potassium", value: "650mg", icon: "fas fa-bolt" }
    ]
  },
  {
    id: 145,
    sku: "SKN-ALS-145",
    name: "Alsi (Flax Seeds)",
    brand: "UNANI HERITAGE",
    slug: "flax-seeds-raw",
    category: "Seeds",
    form: "Whole Seeds",
    tags: ["omega-3", "hair-skin", "weight-loss"],
    unitType: "g",
    mrpPerUnit: 1.40, // 350 / 250g
    discountPercent: 28,
    weightOptions: [250, 500, 1000],
    defaultWeight: 250,
    stock: 100,
    inStock: true,
    rating: 4.6,
    ratingCount: 124,
    isBestSeller: false,
    isFeatured: false,
    gallery: ["/images/alsi-1.jpg", "/images/alsi-2.jpg", "/images/alsi-3.jpg"],
    description: "Premium brown flax seeds, the richest plant source of Omega-3. These seeds are essential for heart health, metabolic boost, and maintaining shiny hair and glowing skin.",
    benefits: [
      "Richest plant source of Omega-3 (ALA)",
      "Promotes hair shine and skin elasticity",
      "Boosts metabolism for weight management",
      "High in Lignans for antioxidant support",
      "Supports heart and joint health"
    ],
    usage: [
      { title: "Grinding", icon: "fas fa-grill-hot", text: "Grind seeds before consumption for maximum nutrient absorption." }
    ],
    nutritionDetails: [
      { label: "Omega-3", value: "22g", icon: "fas fa-fish" },
      { label: "Fiber", value: "27g", icon: "fas fa-leaf" }
    ]
  },
  {
    id: 146,
    sku: "SKN-MET-146",
    name: "Methi Dana (Fenugreek Seeds)",
    brand: "UNANI HERITAGE",
    slug: "methi-dana",
    category: "Seeds",
    form: "Whole Seeds",
    tags: ["diabetes", "hair-growth", "digestion"],
    unitType: "g",
    mrpPerUnit: 1.00, // 250 / 250g
    discountPercent: 28,
    weightOptions: [250, 500, 1000],
    defaultWeight: 250,
    stock: 150,
    inStock: true,
    rating: 4.5,
    ratingCount: 110,
    isBestSeller: false,
    isFeatured: false,
    gallery: ["/images/methi-dana-1.jpg", "/images/methi-dana-2.jpg", "/images/methi-dana-3.jpg"],
    description: "High-quality bitter fenugreek seeds. Widely used for regulating blood sugar, stimuating hair growth, and acting as a natural digestive detoxifier.",
    benefits: [
      "Helps regulate blood sugar levels",
      "Stimulates hair follicles for growth",
      "Potent natural aid for digestion",
      "Helps reduce bad cholesterol (LDL)",
      "Anti-inflammatory properties for joint pain"
    ],
    usage: [
      { title: "Water Infusion", icon: "fas fa-mug-hot", text: "Soak 1 tsp overnight in water; drink the water in the morning." }
    ],
    nutritionDetails: [
      { label: "Iron", value: "33mg", icon: "fas fa-magnet" },
      { label: "Protein", value: "23g", icon: "fas fa-dna" }
    ]
  },
  {
    id: 147,
    sku: "SKN-KLN-147",
    name: "Kalonji (Black Seed)",
    brand: "UNANI HERITAGE",
    slug: "kalonji-seeds",
    category: "Seeds",
    form: "Whole Seeds",
    tags: ["immunity", "respiratory", "general-health"],
    unitType: "g",
    mrpPerUnit: 1.80, // 450 / 250g
    discountPercent: 29,
    weightOptions: [100, 250, 500],
    defaultWeight: 250,
    stock: 200,
    inStock: true,
    rating: 4.9,
    ratingCount: 480,
    isBestSeller: true,
    isFeatured: true,
    gallery: ["/images/kalonji-1.jpg", "/images/kalonji-2.jpg", "/images/kalonji-3.jpg"],
    description: "100% Pure Nigella Sativa. Known as the 'Seed of Blessing,' Kalonji is rich in Thymoquinone and is a universal booster for immunity and respiratory health.",
    benefits: [
      "Universal health and immunity booster",
      "Provides respiratory and lung support",
      "Rich in Thymoquinone (TQ) antioxidant",
      "Potent anti-bacterial and anti-inflammatory",
      "Improves mental focus and memory"
    ],
    usage: [
      { title: "Direct Use", icon: "fas fa-utensils", text: "Take 7 seeds daily with honey for overall vitality." }
    ],
    nutritionDetails: [
      { label: "Thymoquinone", value: "High", icon: "fas fa-flask" },
      { label: "Iron", value: "18mg", icon: "fas fa-vial" }
    ]
  },
  {
    id: 148,
    sku: "SKN-WHT-148",
    name: "Maghaz Akhrot (Walnut Kernels)",
    brand: "UNANI HERITAGE",
    slug: "walnut-kernels",
    category: "Kernels",
    form: "Whole Kernels",
    tags: ["brain-power", "omega-3", "heart"],
    unitType: "g",
    mrpPerUnit: 7.20, // 1800 / 250g
    discountPercent: 22,
    weightOptions: [250, 500, 1000],
    defaultWeight: 250,
    stock: 30,
    inStock: true,
    rating: 4.9,
    ratingCount: 310,
    isBestSeller: true,
    isFeatured: true,
    gallery: ["/images/walnut-1.jpg", "/images/walnut-2.jpg", "/images/walnut-3.jpg"],
    description: "Premium Chilean/Kashmiri walnut kernels. These fresh and crunchy halves are packed with Omega-3 fatty acids and antioxidants for peak brain and heart performance.",
    benefits: [
      "Superior brain food for cognitive function",
      "Heart-protective healthy fats",
      "Loaded with powerful antioxidants",
      "Supports healthy nerve function",
      "Promotes healthy, glowing skin"
    ],
    usage: [
      { title: "Memory", icon: "fas fa-brain", text: "Soak 2-3 kernels overnight and eat in the morning for best results." }
    ],
    nutritionDetails: [
      { label: "Omega-3", value: "9g", icon: "fas fa-droplet" },
      { label: "Protein", value: "15g", icon: "fas fa-dna" }
    ]
  },
  {
    id: 149,
    sku: "SKN-KHF-149",
    name: "Tukh-e-Khurfa (Purslane Seeds)",
    brand: "UNANI HERITAGE",
    slug: "purslane-seeds",
    category: "Seeds",
    form: "Whole Seeds",
    tags: ["liver-heat", "omega-3", "cooling"],
    unitType: "g",
    mrpPerUnit: 2.20, // 550 / 250g
    discountPercent: 18,
    weightOptions: [100, 250, 500],
    defaultWeight: 250,
    stock: 45,
    inStock: true,
    rating: 4.4,
    ratingCount: 38,
    isBestSeller: false,
    isFeatured: false,
    gallery: ["/images/khurfa-1.jpg", "/images/khurfa-2.jpg", "/images/khurfa-3.jpg"],
    description: "A specialized traditional seed known for its high Omega-3 content and its unique ability to reduce intense internal liver and kidney heat.",
    benefits: [
      "Effectively reduces intense liver heat",
      "Highest plant-based Omega-3 source",
      "Supports urinary tract and kidney health",
      "Helps lower internal fevers",
      "Naturally purifies the blood"
    ],
    usage: [
      { title: "Cooling Drink", icon: "fas fa-glass-water", text: "Mix with water or barley water for cooling the liver." }
    ],
    nutritionDetails: [
      { label: "Vitamin A", value: "1320 IU", icon: "fas fa-eye" },
      { label: "Magnesium", value: "68mg", icon: "fas fa-atom" }
    ]
  },
  {
    id: 150,
    sku: "SKN-SES-150",
    name: "Safed Til (White Sesame Seeds)",
    brand: "UNANI HERITAGE",
    slug: "white-sesame-seeds",
    category: "Seeds",
    form: "Whole Seeds",
    tags: ["calcium", "bones", "winter-tonic"],
    unitType: "g",
    mrpPerUnit: 2.00, // 500 / 250g
    discountPercent: 20,
    weightOptions: [250, 500, 1000],
    defaultWeight: 250,
    stock: 90,
    inStock: true,
    rating: 4.7,
    ratingCount: 88,
    isBestSeller: false,
    isFeatured: false,
    gallery: ["/images/sesame-1.jpg", "/images/sesame-2.jpg", "/images/sesame-3.jpg"],
    description: "Double-filtered clean white sesame seeds. An exceptional source of natural calcium, these seeds are vital for bone density, dental health, and winter energy.",
    benefits: [
      "Extremely high natural calcium for bones",
      "Strengthens teeth and dental enamel",
      "Lubricates joints to prevent stiffness",
      "Excellent winter energy and warmth tonic",
      "Improves skin texture and health"
    ],
    usage: [
      { title: "Winter Tonic", icon: "fas fa-fire", text: "Mix with jaggery or add to laddu for a winter health boost." }
    ],
    nutritionDetails: [
      { label: "Calcium", value: "975mg", icon: "fas fa-bone" },
      { label: "Iron", value: "14.6mg", icon: "fas fa-vial" }
    ]
  },
  {
    id: 151,
    sku: "SKN-BAL-151",
    name: "Tukh-e-Balangu",
    brand: "UNANI HERITAGE",
    slug: "balangu-seeds",
    category: "Seeds",
    form: "Whole Seeds",
    tags: ["cooling", "stomach", "hydration"],
    unitType: "g",
    mrpPerUnit: 1.60, // 400 / 250g
    discountPercent: 25,
    weightOptions: [100, 250, 500],
    defaultWeight: 250,
    stock: 80,
    inStock: true,
    rating: 4.5,
    ratingCount: 64,
    isBestSeller: false,
    isFeatured: false,
    gallery: ["/images/balangu-1.jpg", "/images/balangu-2.jpg", "/images/balangu-3.jpg"],
    description: "Traditional hydration seeds used in sherbets. Balangu seeds are superior for reducing stomach heat and providing a calming effect on the nervous system.",
    benefits: [
      "Provides exceptional internal hydration",
      "Reduces chronic stomach and body heat",
      "Calming effect on the mind and nerves",
      "Improves digestion and bowel movement",
      "Supports cardiovascular health"
    ],
    usage: [
      { title: "Hydration", icon: "fas fa-faucet-drip", text: "Soak in water for 10 mins and add to your favorite beverages." }
    ],
    nutritionDetails: [
      { label: "Omega-3", value: "15g", icon: "fas fa-heart" },
      { label: "Fiber", value: "High", icon: "fas fa-leaf" }
    ]
  },
  {
    id: 152,
    sku: "SKN-ALM-152",
    name: "Maghaz Badam (Almond Kernels)",
    brand: "UNANI HERITAGE",
    slug: "almond-kernels",
    category: "Kernels",
    form: "Whole Kernels",
    tags: ["memory", "protein", "vitamin-e"],
    unitType: "g",
    mrpPerUnit: 6.40, // 1600 / 250g
    discountPercent: 25,
    weightOptions: [250, 500, 1000],
    defaultWeight: 250,
    stock: 50,
    inStock: true,
    rating: 4.9,
    ratingCount: 420,
    isBestSeller: true,
    isFeatured: true,
    gallery: ["/images/almond-1.jpg", "/images/almond-2.jpg", "/images/almond-3.jpg"],
    description: "Premium California/Gurbandi almond kernels. A nutrient-dense superfood famous for sharpening memory, improving eyesight, and providing sustained energy.",
    benefits: [
      "Sharpen memory and cognitive function",
      "Supports healthy eyesight and eye health",
      "High in Vitamin E for skin and hair",
      "Excellent source of plant-based protein",
      "Zero cholesterol heart-healthy snack"
    ],
    usage: [
      { title: "Memory Boost", icon: "fas fa-brain", text: "Soak 7-10 almonds overnight, peel and eat in the morning." }
    ],
    nutritionDetails: [
      { label: "Vitamin E", value: "26mg", icon: "fas fa-sparkles" },
      { label: "Protein", value: "21g", icon: "fas fa-dna" },
      { label: "Magnesium", value: "270mg", icon: "fas fa-atom" }
    ]
  }
];