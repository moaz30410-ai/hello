export const ESSENTIAL_DATES_ARRAY = [
  {
    id: 166,
    sku: "DTE-AJW-PRM-166",
    name: "Ajwa Khajoor (Premium Madinah)",
    brand: "CHEF SELECT PREMIUM",
    slug: "ajwa-dates-premium",
    category: "Dates",
    form: "Soft Dried Fruit",
    tags: ["heart-health", "sunnah", "premium", "antioxidant", "energy", "fiber-rich"],

    searchAliases: [
      "Ajwa dates",
      "Madina dates",
      "Ajwa khajoor",
      "مدینہ کھجور",
      "Ajwa premium dates",
      "اجوا کھجور",
      "holy dates Madinah",
      "Prophetic dates",
      "healthy dates snacks",
      "natural energy dates"
    ],

    unitType: "g",
    mrpPerUnit: 7.00,
    discountPercent: 5,
    weightOptions: [250, 500, 1000],
    defaultWeight: 500,

    stock: 45,
    inStock: true,
    rating: 4.9,
    ratingCount: 312,
    isBestSeller: true,
    isNew: false,

    gallery: [
      "/images/ajwa-hero.jpg",
      "/images/ajwa-texture.jpg",
      "/images/ajwa-packaging.jpg"
    ],

    // TEST ONLY: Delay image loading by 6 seconds to test fallback system
    // Set to 0 or remove _testImageLoadDelay to load immediately
    _testImageLoadDelay: 6000,

    description: "Ajwa dates originate from the blessed region of Madinah and are revered for their rich, naturally sweet flavor alongside a dense nutrient matrix that includes natural sugars, carbohydrate energy, dietary fiber, potassium and magnesium. They combine traditional cultural value with modern nutritional benefits supporting heart, digestion and overall health. Specific antioxidants such as flavonoids and phenolic compounds contribute to cellular protection and reduced oxidative stress." ,

    benefits: [
      "High natural antioxidants support cellular protection and anti-inflammatory effects",
      "Rich in potassium and magnesium that help heart health and blood pressure regulation",
      "Provides sustained energy from natural carbohydrate sugars",
      "Dietary fiber supports digestive comfort and regular bowel movements",
      "Traditional Sunnah connection with spiritual health relevance"
    ],

    usage: [
      {
        title: "Prophetic Morning Boost",
        icon: "fa-solid fa-sun",
        text: "Consume 5–7 dates on an empty stomach with water each morning for natural energy and digestive readiness."
      },
      {
        title: "Pre-Workout Energy Ritual",
        icon: "fa-solid fa-dumbbell",
        text: "Have 3–5 Ajwa dates 15–30 minutes before physical activity for natural carbohydrate energy support."
      },
      {
        title: "Antioxidant Snack Pairing",
        icon: "fa-solid fa-heart",
        text: "Combine with nuts or yogurt as a heart-healthy snack rich in fiber and minerals."
      }
    ],

    nutritionDetails: [
      { label: "Calories", value: "Approx. 282 kcal per 100g", icon: "fa-solid fa-fire" },
      { label: "Carbohydrates", value: "≈75g per 100g (natural sugars)", icon: "fa-solid fa-bread-slice" },
      { label: "Dietary Fiber", value: "≈7g per 100g", icon: "fa-solid fa-wheat-awn" },
      { label: "Potassium", value: "≈696mg per 100g", icon: "fa-solid fa-bolt" },
      { label: "Magnesium", value: "≈54mg per 100g", icon: "fa-solid fa-bone" },
      { label: "Iron", value: "≈0.9mg per 100g", icon: "fa-solid fa-magnet" }
    ],

    uiFlags: {
      disableZoom: false,
      hideDiscountOnHover: false
    }
  },

  {
    id: 167,
    sku: "DTE-MAZ-IRA-167",
    name: "Mazafati (Iranian Black Dates)",
    brand: "CHEF SELECT PREMIUM",
    slug: "mazafati-iranian-dates",
    category: "Dates",
    form: "Fresh Soft Fruit",
    tags: ["soft", "hydration", "energy", "fiber-rich", "anemia-support", "antioxidant"],

    searchAliases: [
      "Mazafati dates",
      "Iranian dates",
      "Bam dates",
      "برفیلے کھجور",
      "Kimia dates",
      "fresh soft dates",
      "Mazafati fresh dates",
      "soft black dates",
      "natural hydration fruit",
      "athlete energy dates"
    ],

    unitType: "g",
    mrpPerUnit: 2.20,
    discountPercent: 23,
    weightOptions: [500, 1000],
    defaultWeight: 500,

    stock: 150,
    inStock: true,
    rating: 4.7,
    ratingCount: 520,
    isBestSeller: true,
    isNew: false,

    gallery: [
      "/images/mazafati-hero.jpg",
      "/images/mazafati-texture.jpg",
      "/images/mazafati-packaging.jpg"
    ],

    description: "Mazafati dates, also known as Bam dates from Iran, are prized for their exceptionally soft, moist texture and deep sweet flavor. They deliver high natural energy and abundant minerals, including potassium and iron, with a balanced carbohydrate and fiber matrix that supports sustained energy release. Their high fiber and antioxidant content contribute to digestive support and overall metabolic wellness." ,

    benefits: [
      "Ultra-soft texture for easy consumption anytime",
      "Natural electrolyte balance with potassium helping heart function",
      "Good source of natural sugars and fiber for sustained energy",
      "Potassium and iron content support anemia prevention",
      "Antioxidants help reduce oxidative stress"
    ],

    usage: [
      {
        title: "Iftar Hydration Companion",
        icon: "fa-solid fa-mug-saucer",
        text: "Enjoy 3–5 dates with water at iftar time to quickly replenish energy and electrolytes after fasting."
      },
      {
        title: "Sweet Culinary Enhancer",
        icon: "fa-solid fa-utensils",
        text: "Use in desserts, smoothies, or fruit salads for natural sweetness and nutrient density."
      },
      {
        title: "On-the-Go Natural Snack",
        icon: "fa-solid fa-carrot",
        text: "Carry a portion of Mazafati dates for quick natural energy during workouts or long activity."
      }
    ],

    nutritionDetails: [
      { label: "Calories", value: "275-290 kcal per 100g", icon: "fa-solid fa-fire" },
      { label: "Carbohydrates", value: "≈75g per 100g", icon: "fa-solid fa-bread-slice" },
      { label: "Dietary Fiber", value: "≈7g per 100g", icon: "fa-solid fa-wheat-awn" },
      { label: "Potassium", value: "≈625-696mg per 100g", icon: "fa-solid fa-bolt" },
      { label: "Iron", value: "≈1-2.7mg per 100g", icon: "fa-solid fa-magnet" },
      { label: "Protein", value: "≈2-3g per 100g", icon: "fa-solid fa-dna" }
    ],

    uiFlags: {
      disableZoom: false,
      hideDiscountOnHover: false
    }
  },
   {
    id: 168,
    sku: "DTE-CHU-DRY-168",
    name: "Chuara (Premium Dried Dates)",
    brand: "CHEF SELECT PREMIUM",
    slug: "dried-dates-chuara",
    category: "Dates",
    form: "Hard Dried",
    tags: ["stamina", "traditional-medicine", "winter", "bone-health", "fiber-rich"],

    searchAliases: [
      "Chuara dates",
      "dry dates",
      "خشک کھجور",
      "سُکھا کھجور",
      "sun-dried dates",
      "dried Aseel dates",
      "nutritious dry dates",
      "dates for energy",
      "dates for digestion"
    ],

    unitType: "g",
    mrpPerUnit: 1.70,
    discountPercent: 24,
    weightOptions: [250, 500, 1000],
    defaultWeight: 500,

    stock: 120,
    inStock: true,
    rating: 4.5,
    ratingCount: 145,
    isBestSeller: false,
    isNew: false,

    gallery: [
      "/images/chuara-hero.jpg",
      "/images/chuara-texture.jpg",
      "/images/chuara-packaging.jpg"
    ],

    description: "Chuara, also known as dry dates, are naturally dehydrated dates with a deeply concentrated sweetness and dense nutrients. Drying concentrates fiber, natural sugars, and minerals like potassium, calcium, magnesium and iron, making them an excellent source of sustained energy, digestive support, and essential micronutrients. Traditionally valued in south asian nutrition and winter health protocols for their warming and strengthening effects, they offer a long shelf life and versatile culinary use." ,

    benefits: [
      "Highly concentrated source of natural energy with dense carbohydrates and sugars",
      "Rich in dietary fiber that supports gut health and regular digestion",
      "Potassium and magnesium help maintain electrolyte balance and heart health",
      "Calcium and phosphorus for bone strength and structural support",
      "Antioxidants and phenolics that support oxidative stress reduction"
    ],

    usage: [
      {
        title: "Winter Strength Protocol",
        icon: "fa-solid fa-thermometer-snow",
        text: "Consume 3–5 pieces of chuara daily during cooler months to support metabolic warmth, energy and bone health."
      },
      {
        title: "Pre-Workout Energy Boost",
        icon: "fa-solid fa-dumbbell",
        text: "Use dry dates as an energy snack before exercise for quick natural carbohydrate fuel."
      },
      {
        title: "Digestive Support Soak",
        icon: "fa-solid fa-glass-water",
        text: "Soak 5–7 dry dates overnight and eat with the water in the morning to support digestive regularity."
      }
    ],

    nutritionDetails: [
      { label: "Energy", value: "≈320 kcal per 100g", icon: "fa-solid fa-fire" },
      { label: "Carbohydrates", value: "≈75g per 100g", icon: "fa-solid fa-bread-slice" },
      { label: "Dietary Fiber", value: "≈8.9g per 100g", icon: "fa-solid fa-wheat-awn" },
      { label: "Potassium", value: "≈650mg per 100g", icon: "fa-solid fa-bolt" },
      { label: "Magnesium", value: "≈45mg per 100g", icon: "fa-solid fa-bone" },
      { label: "Iron", value: "≈1.2mg per 100g", icon: "fa-solid fa-magnet" }
    ],

    uiFlags: {
      disableZoom: false,
      hideDiscountOnHover: false
    }
  },

  {
    id: 169,
    sku: "DTE-ASL-PAK-169",
    name: "Aseel Khajoor (Sindh Selection)",
    brand: "CHEF SELECT PREMIUM",
    slug: "aseel-dates-pakistan",
    category: "Dates",
    form: "Firm/Pitted",
    tags: ["local", "cooking", "economical", "fiber-rich", "energy"],

    searchAliases: [
      "Aseel dates",
      "Khairpur dates",
      "Sindh dates",
      "عسيل کھجور",
      "Aseel dry khajoor",
      "Pakistan dates export",
      "Aseel semi-dry dates",
      "Aseel chewy dates",
      "natural sweet dates",
      "dates for baking"
    ],

    unitType: "g",
    mrpPerUnit: 1.40,
    discountPercent: 21,
    weightOptions: [500, 1000, 5000],
    defaultWeight: 1000,

    stock: 200,
    inStock: true,
    rating: 4.3,
    ratingCount: 98,
    isBestSeller: false,
    isNew: true,

    gallery: [
      "/images/aseel-hero.jpg",
      "/images/aseel-texture.jpg",
      "/images/aseel-packaging.jpg"
    ],

    description: "Aseel Khajoor from Sindh, Pakistan, is a semi-dry, firm-textured date prized for its deep caramel sweetness and balanced nutrient profile. High in natural sugars, fiber, potassium, magnesium, and iron, Aseel dates offer sustained energy, digestive support, and essential micronutrients. Used widely in baking, cooking and as a wholesome snack, Aseel dates are celebrated for both their nutritional value and cultural heritage as one of Pakistan’s key export dates." ,

    benefits: [
      "Rich source of natural carbohydrates providing sustained energy",
      "Dietary fiber aids digestion and fullness",
      "Potassium and magnesium help support heart function and electrolyte balance",
      "Iron content supports healthy blood and oxygen transport",
      "Versatile use from snacking to culinary applications"
    ],

    usage: [
      {
        title: "Daily Energy Snack",
        icon: "fa-solid fa-carrot",
        text: "Eat 4–6 Aseel dates as a wholesome natural energy snack anytime during the day."
      },
      {
        title: "Natural Sweetener in Cooking",
        icon: "fa-solid fa-utensils",
        text: "Use chopped Aseel dates in baking, porridges, or sauces as a natural sweetener with nutrient retention."
      },
      {
        title: "Family Bulk Planning",
        icon: "fa-solid fa-users",
        text: "Keep bulk Aseel dates at home for daily family nutrition and fiber support."
      }
    ],

    nutritionDetails: [
      { label: "Calories", value: "≈277–300 kcal per 100g", icon: "fa-solid fa-fire" },
      { label: "Carbohydrates", value: "≈70–75g per 100g", icon: "fa-solid fa-bread-slice" },
      { label: "Dietary Fiber", value: "≈6–8g per 100g", icon: "fa-solid fa-wheat-awn" },
      { label: "Potassium", value: "≈696mg per 100g", icon: "fa-solid fa-bolt" },
      { label: "Magnesium", value: "≈54mg per 100g", icon: "fa-solid fa-bone" },
      { label: "Iron", value: "≈0.9mg per 100g", icon: "fa-solid fa-magnet" }
    ],

    uiFlags: {
      disableZoom: false,
      hideDiscountOnHover: false
    }
  }
];

