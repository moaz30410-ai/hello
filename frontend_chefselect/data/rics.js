export const PAKISTANI_RICE_ARRAY = [
  {
    id: 166,
    sku: "RIC-KAI-166",
    name: "1121 Kainat Extra Long Grain Basmati",
    brand: "UNANI HERITAGE",
    slug: "1121-kainat-basmati",
    category: "Rice",
    form: "Polished Long Grain",
    tags: ["biryani-special", "aromatic", "premium"],
    
    // Pricing Logic (Based on 1kg default)
    unitType: "kg",
    mrpPerUnit: 450.00, 
    discountPercent: 15,
    weightOptions: [1, 5, 10, 25],
    defaultWeight: 1,
    
    stock: 500,
    inStock: true,
    rating: 4.9,
    ratingCount: 840,
    isBestSeller: true,
    isFeatured: true,
    
    gallery: [
      "/images/kainat-rice-1.jpg",
      "/images/kainat-rice-2.jpg",
      "/images/kainat-rice-3.jpg"
    ],

    description: "The pride of Punjab, our 1121 Kainat Basmati is aged for over 12 months to ensure maximum elongation. With an average grain length of 8.3mm+, it is the gold standard for special occasion Biryani, offering a non-sticky, fluffy texture and heavenly aroma.",

    benefits: [
      "Extra Long Grain (8.3mm+) for elegant presentation",
      "Aged for 12+ months for superior fluffiness",
      "Heavenly natural aroma that fills the kitchen",
      "Non-sticky grains that remain separate after cooking",
      "Premium restaurant quality for home cooking"
    ],

    usage: [
      { title: "Biryani Special", icon: "fas fa-bowl-rice", text: "Soak for 45 minutes before boiling for maximum length." },
      { title: "Storage", icon: "fas fa-box-archive", text: "Keep in a cool, dry place to maintain its aged aroma." }
    ],

    nutritionDetails: [
      { label: "Carbohydrates", value: "78g", icon: "fas fa-bread-slice" },
      { label: "Protein", value: "8g", icon: "fas fa-dna" },
      { label: "Energy", value: "350 kcal", icon: "fas fa-fire" }
    ]
  },
  {
    id: 167,
    sku: "RIC-SUP-167",
    name: "Super Basmati (Old Aged)",
    brand: "UNANI HERITAGE",
    slug: "super-basmati-rice",
    category: "Rice",
    form: "Polished Grain",
    tags: ["pulao-special", "daily-premium", "aged"],
    
    unitType: "kg",
    mrpPerUnit: 380.00,
    discountPercent: 16,
    weightOptions: [1, 5, 10, 25],
    defaultWeight: 1,
    
    stock: 400,
    inStock: true,
    rating: 4.8,
    ratingCount: 620,
    isBestSeller: true,
    isFeatured: false,
    
    gallery: ["/images/super-basmati-1.jpg", "/images/super-basmati-2.jpg", "/images/super-basmati-3.jpg"],

    description: "Our traditional Super Basmati is aged for 2 years to achieve a deep, nutty flavor. It is the perfect choice for daily premium meals like Pulao and Daal Chawal, offering easy digestion and a low glycemic index.",

    benefits: [
      "Aged for 2 years for a traditional nutty flavor",
      "Perfect elongation upon cooking",
      "Low Glycemic Index, making it healthier for daily use",
      "Soft texture that is very easy to digest",
      "Authentic staple for every Pakistani household"
    ],

    usage: [
      { title: "Daily Pulao", icon: "fas fa-pot-food", text: "Best results when cooked with a 1:2 rice to water ratio." }
    ],

    nutritionDetails: [
      { label: "Carbohydrates", value: "77g", icon: "fas fa-bread-slice" },
      { label: "Fiber", value: "1.2g", icon: "fas fa-leaf" }
    ]
  },
  {
    id: 168,
    sku: "RIC-SEL-168",
    name: "Sella Rice (Golden/Steam)",
    brand: "UNANI HERITAGE",
    slug: "sella-basmati-rice",
    category: "Rice",
    form: "Parboiled Grain",
    tags: ["biryani", "zarda", "commercial-cooking"],
    
    unitType: "kg",
    mrpPerUnit: 400.00,
    discountPercent: 15,
    weightOptions: [1, 5, 10, 25],
    defaultWeight: 1,
    
    stock: 300,
    inStock: true,
    rating: 4.7,
    ratingCount: 450,
    isBestSeller: false,
    isFeatured: false,
    
    gallery: ["/images/sella-rice-1.jpg", "/images/sella-rice-2.jpg", "/images/sella-rice-3.jpg"],

    description: "Parboiled to retain maximum nutrients, our Sella Basmati is famous for its high heat resistance. It is the preferred choice for commercial catering, large daawats, and traditional sweet dishes like Zarda.",

    benefits: [
      "High heat resistance - grains don't break during mixing",
      "Uniform golden color after steaming",
      "Ideal for Zarda (Sweet Rice) and commercial Biryani",
      "Retains more minerals due to the parboiling process",
      "Excellent for large-scale catering and events"
    ],

    usage: [
      { title: "Pro Tip", icon: "fas fa-lightbulb", text: "Requires longer soaking (1.5 - 2 hours) than regular Basmati." }
    ],

    nutritionDetails: [
      { label: "Protein", value: "8.2g", icon: "fas fa-dna" },
      { label: "Fiber", value: "1.5g", icon: "fas fa-leaf" }
    ]
  },
  {
    id: 169,
    sku: "RIC-KRN-169",
    name: "Super Kernel Steam Basmati",
    brand: "UNANI HERITAGE",
    slug: "super-kernel-steam",
    category: "Rice",
    form: "Steam Processed",
    tags: ["daily-use", "high-quality", "long-grain"],
    
    unitType: "kg",
    mrpPerUnit: 360.00,
    discountPercent: 14,
    weightOptions: [1, 5, 10, 25],
    defaultWeight: 1,
    
    stock: 350,
    inStock: true,
    rating: 4.6,
    ratingCount: 290,
    isBestSeller: false,
    isFeatured: false,
    
    gallery: ["/images/kernel-steam-1.jpg", "/images/kernel-steam-2.jpg", "/images/kernel-steam-3.jpg"],

    description: "Processed using modern steam technology, this rice offers a bright white appearance and extra length. It is completely non-sticky and requires a shorter soaking time, making it ideal for modern, fast-paced kitchens.",

    benefits: [
      "Steam processed for superior grain length",
      "Bright white, elegant appearance",
      "Completely non-sticky texture after cooking",
      "Consistent quality in every bag",
      "Short soaking time for quick meal preparation"
    ],

    nutritionDetails: [
      { label: "Energy", value: "348 kcal", icon: "fas fa-bolt" },
      { label: "Carbohydrates", value: "78g", icon: "fas fa-bread-slice" }
    ]
  },
  {
    id: 170,
    sku: "RIC-BAN-170",
    name: "Banaspati Rice (Classic)",
    brand: "UNANI HERITAGE",
    slug: "banaspati-rice",
    category: "Rice",
    form: "Polished Grain",
    tags: ["economical", "traditional", "daily-staple"],
    
    unitType: "kg",
    mrpPerUnit: 290.00,
    discountPercent: 17,
    weightOptions: [1, 5, 10, 25],
    defaultWeight: 1,
    
    stock: 450,
    inStock: true,
    rating: 4.4,
    ratingCount: 210,
    isBestSeller: false,
    isFeatured: false,
    
    gallery: ["/images/banaspati-rice-1.jpg", "/images/banaspati-rice-2.jpg", "/images/banaspati-rice-3.jpg"],

    description: "An authentic, economical choice for everyday household use. Our Classic Banaspati offers a soft texture and traditional taste, making it a reliable staple for families across the region.",

    benefits: [
      "Great value for money daily staple",
      "Authentic traditional Pakistani rice taste",
      "Soft and delicious mouthfeel",
      "Widely used and trusted for mid-range dishes",
      "Naturally sourced and processed"
    ],

    nutritionDetails: [
      { label: "Protein", value: "7g", icon: "fas fa-dna" },
      { label: "Energy", value: "340 kcal", icon: "fas fa-fire" }
    ]
  },
  {
    id: 171,
    sku: "RIC-TOT-171",
    name: "Tota Basmati (Broken Rice)",
    brand: "UNANI HERITAGE",
    slug: "tota-basmati-rice",
    category: "Rice",
    form: "Broken Grain",
    tags: ["kheer", "khichdi", "budget-friendly"],
    
    unitType: "kg",
    mrpPerUnit: 220.00,
    discountPercent: 18,
    weightOptions: [1, 5, 10, 25],
    defaultWeight: 1,
    
    stock: 600,
    inStock: true,
    rating: 4.5,
    ratingCount: 540,
    isBestSeller: true,
    isFeatured: false,
    
    gallery: ["/images/tota-rice-1.jpg", "/images/tota-rice-2.jpg", "/images/tota-rice-3.jpg"],

    description: "Broken grains of pure Basmati that retain the same aromatic profile as full grains. Essential for making creamy Kheer, Firni, and soft, comforting Khichdi.",

    benefits: [
      "Best for creamy textures in desserts like Kheer",
      "Ideal for soft, easily digestible Khichdi",
      "Same famous Basmati aroma at a lower price",
      "Fast cooking time due to broken grain structure",
      "Excellent natural thickener for soups and gravies"
    ],

    usage: [
      { title: "Desserts", icon: "fas fa-ice-cream", text: "Wash well and boil with milk until soft for the perfect Kheer base." }
    ],

    nutritionDetails: [
      { label: "Energy", value: "345 kcal", icon: "fas fa-bolt" },
      { label: "Carbohydrates", value: "77g", icon: "fas fa-bread-slice" }
    ]
  },
  {
    id: 172,
    sku: "RIC-BRW-172",
    name: "Brown Basmati Rice",
    brand: "UNANI HERITAGE",
    slug: "brown-basmati-rice",
    category: "Rice",
    form: "Unpolished Whole Grain",
    tags: ["diet-food", "diabetes-friendly", "fitness"],
    
    unitType: "kg",
    mrpPerUnit: 550.00,
    discountPercent: 18,
    weightOptions: [1, 2, 5],
    defaultWeight: 1,
    
    stock: 100,
    inStock: true,
    rating: 4.7,
    ratingCount: 180,
    isBestSeller: false,
    isFeatured: true,
    
    gallery: ["/images/brown-rice-1.jpg", "/images/brown-rice-2.jpg", "/images/brown-rice-3.jpg"],

    description: "Unpolished whole grain rice that retains its nutrient-dense bran and germ. With high fiber and a low glycemic index, it is the ultimate choice for weight management and diabetic health.",

    benefits: [
      "High fiber content aids in weight loss",
      "Low Glycemic Index for blood sugar management",
      "Rich in B-vitamins and natural minerals",
      "Keeps you full for longer durations",
      "100% whole grain heart-healthy option"
    ],

    usage: [
      { title: "Fitness Tip", icon: "fas fa-dumbbell", text: "Requires longer cooking time; soak for at least 1 hour for better texture." }
    ],

    nutritionDetails: [
      { label: "Fiber", value: "3.5g", icon: "fas fa-leaf" },
      { label: "Fat", value: "1.8g", icon: "fas fa-droplet" },
      { label: "Protein", value: "9g", icon: "fas fa-dna" }
    ]
  },
  {
    id: 173,
    sku: "RIC-JAS-173",
    name: "Jasmine Rice (Fragrant)",
    brand: "UNANI HERITAGE",
    slug: "jasmine-rice",
    category: "Rice",
    form: "Polished Grain",
    tags: ["sticky-rice", "aromatic", "chinese-thai"],
    
    unitType: "kg",
    mrpPerUnit: 500.00,
    discountPercent: 16,
    weightOptions: [1, 2, 5],
    defaultWeight: 1,
    
    stock: 80,
    inStock: true,
    rating: 4.5,
    ratingCount: 95,
    isBestSeller: false,
    isFeatured: false,
    
    gallery: ["/images/jasmine-rice-1.jpg", "/images/jasmine-rice-2.jpg", "/images/jasmine-rice-3.jpg"],

    description: "A premium fragrant rice with a delicate floral aroma and a slightly sticky texture. Specifically imported for authentic Thai, Chinese, and Asian fusion cooking.",

    benefits: [
      "Delicate floral aroma unique to Jasmine rice",
      "Slightly sticky texture perfect for Asian cuisine",
      "Soft and silky grain mouthfeel",
      "Excellent for Garlic Rice and Thai Curry pairings",
      "Premium imported grade for a unique dining experience"
    ],

    nutritionDetails: [
      { label: "Energy", value: "355 kcal", icon: "fas fa-fire" },
      { label: "Carbohydrates", value: "80g", icon: "fas fa-bread-slice" }
    ]
  }
];