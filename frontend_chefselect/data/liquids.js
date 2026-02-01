export const LIQUIDS = [
  {
    id: 26,
    sku: "LVS-SID-26",
    name: "Pure Sidr Honey (Beri Ka Shahad)",
    brand: "CHEF SELECT PREMIUM",
    slug: "sidr-honey",
    category: "Liquid Tonics",
    form: "Liquid",
    tags: ["immunity", "energy", "healing"],
    unitType: "g",
    mrpPerUnit: 6.00,
    discountPercent: 0,
    weightOptions: [250, 500],
    defaultWeight: 250,
    stock: 15,
    inStock: true,
    rating: 4.9,
    ratingCount: 320,
    gallery: ["/images/sidr-honey.jpg"],
    description: "A rare, premium monofloral honey from the nectar of Ziziphus spina-christi (Sidr) trees, known for its exceptional therapeutic-grade properties. This ancient apiarian treasure delivers potent immunomodulatory effects through unique enzymatic complexes while serving as a comprehensive wound-healing agent through hydrogen peroxide generation and hyperosmolar drawing action for deep tissue repair.",
benefits: [
  "Comprehensive Immunomodulatory & Adaptive Response",
  "Accelerates Deep Tissue Wound Healing & Epithelialization",
  "Potent Broad-Spectrum Natural Antibiotic Action",
  "Provides Sustained Energy Release Through Complex Sugars",
  "Rich in Bioavailable Mineral Matrix & Enzymatic Factors"
],
usage: [
  { title: "Therapeutic Energy Protocol", icon: "fas fa-bolt", text: "Consume 15g (1 tablespoon) each morning on empty stomach for sustained energy without glycemic spikes." },
  { title: "Topical Wound Management", icon: "fas fa-band-aid", text: "Apply medical-grade layer on clean wounds, burns, or ulcers; cover with sterile dressing for enhanced healing." },
  { title: "Immunological Fortification", icon: "fas fa-shield-alt", text: "Take 10g dissolved in warm water with lemon during seasonal transitions for immune system priming." }
],
nutritionDetails: [
  { label: "Therapeutic Calories", value: "64 kcal (Complex Release)", icon: "fas fa-fire" },
  { label: "Enzymatic Sugars", value: "17g (Fructose Dominant)", icon: "fas fa-seedling" },
  { label: "Antioxidant Capacity", value: "High ORAC 450+", icon: "fas fa-shield-virus" },
  { label: "Lipid Profile", value: "0g (Pure Carbohydrate)", icon: "fas fa-oil-can" },
  { label: "Mineral Density", value: "Iron, Zinc, Potassium", icon: "fas fa-atom" }
]
  },
  {
    id: 27,
    sku: "LVS-ROS-27",
    name: "Premium Rose Water (Arq-e-Gulab)",
    brand: "CHEF SELECT PREMIUM",
    slug: "rose-water",
    category: "Distillates",
    form: "Liquid",
    tags: ["skin-care", "cooling", "eye-health"],
    unitType: "ml",
    mrpPerUnit: 0.25,
    discountPercent: 25,
    weightOptions: [120, 250, 800],
    defaultWeight: 800,
    stock: 60,
    inStock: true,
    rating: 4.8,
    ratingCount: 540,
    gallery: ["/images/rose-water.jpg"],
    description: "Triple hydro-distilled Rosa damascena essence captured through traditional copper alembic distillation, preserving complete volatile oil profile and phenolic compounds. This premium hydrosol functions as a comprehensive dermato-therapeutic agent delivering immediate vasoconstrictive cooling, pH normalization, and ocular anti-inflammatory benefits while maintaining complete chemical-free integrity.",
benefits: [
  "Complete Dermato-Therapeutic pH Normalization",
  "Immediate Vasoconstrictive Cooling & Anti-Erythema",
  "Soothes Ocular Inflammation & Conjunctival Irritation",
  "Reduces Inflammatory Acne & Rosacea Manifestations",
  "100% Chemical-Free Botanical Hydrosol Integrity"
],
usage: [
  { title: "Dermatological Toner Protocol", icon: "fas fa-spa", text: "Apply with cotton pad as post-cleansing toner; follow with moisturizer for complete skincare regimen." },
  { title: "Ocular Anti-Inflammatory Therapy", icon: "fas fa-eye", text: "Soak sterile cotton pads; apply as compress for 10 minutes to relieve photophobia and ocular fatigue." },
  { title: "Therapeutic Inhalation", icon: "fas fa-lungs", text: "Use in steam inhalation or diffuser for respiratory soothing and aromatic nervous system calming." }
],
nutritionDetails: [
  { label: "Vitamer Complex", value: "A, C, E (Topical)", icon: "fas fa-vitamins" },
  { label: "Alcohol Content", value: "0% (Pure Hydrosol)", icon: "fas fa-wine-bottle" },
  { label: "Thermic Value", value: "0 kcal (Non-Caloric)", icon: "fas fa-temperature-low" },
  { label: "Distillation Purity", value: "Copper Alembic", icon: "fas fa-industry" },
  { label: "Phenolic Compounds", value: "Geraniol, Citronellol", icon: "fas fa-flask" }
]
  },
  {
    id: 28,
    sku: "LVS-BLA-28",
    name: "Extra Virgin Black Seed Oil (Kalonji Oil)",
    brand: "CHEF SELECT PREMIUM",
    slug: "black-seed-oil",
    category: "Medicinal Oils",
    form: "Liquid",
    tags: ["immunity", "hair-care", "respiratory"],
    unitType: "ml",
    mrpPerUnit: 6.00,
    discountPercent: 25,
    weightOptions: [100],
    defaultWeight: 100,
    stock: 30,
    inStock: true,
    rating: 4.9,
    ratingCount: 410,
    gallery: ["/images/kalonji-oil.jpg"],
    description: "First cold-pressed Nigella sativa seed oil standardized for 3% thymoquinone content, delivering comprehensive immunomodulatory effects through Th1/Th2 cytokine balance modulation. This premium oleoresin provides potent hair follicular stimulation through scalp angiogenesis while offering significant bronchodilatory support and hepatoprotective benefits through unique quinone-mediated pathways.",
benefits: [
  "Comprehensive Th1/Th2 Immunomodulatory Action",
  "Stimulates Scalp Angiogenesis & Anagen Phase Induction",
  "Provides Bronchodilatory Support for Reactive Airways",
  "Delivers Potent Hepatoprotective & Choleretic Effects",
  "Modulates Inflammatory Cascade in Arthritic Conditions"
],
usage: [
  { title: "Immunological Fortification Protocol", icon: "fas fa-shield-virus", text: "Take 5ml (1 teaspoon) with raw honey each morning for comprehensive immune system optimization." },
  { title: "Trichological Regeneration Therapy", icon: "fas fa-hands-helping", text: "Massage 10ml into scalp nightly for 3 months; wrap with warm towel for enhanced follicular penetration." },
  { title: "Respiratory Support Protocol", icon: "fas fa-wind", text: "Consume with warm milk and honey during asthma exacerbations or seasonal allergic rhinitis episodes." }
],
nutritionDetails: [
  { label: "Active Quinone", value: "Thymoquinone 3%", icon: "fas fa-vial" },
  { label: "Essential Fatty Acids", value: "Omega-3/6/9 Complex", icon: "fas fa-fish" },
  { label: "Lipid Content", value: "14g (Therapeutic Carrier)", icon: "fas fa-oil-can" },
  { label: "Energy Density", value: "120 kcal (Concentrated)", icon: "fas fa-battery-three-quarters" },
  { label: "Vitamin E Complex", value: "Mixed Tocopherols", icon: "fas fa-capsules" }
]
  },
  {
    id: 29,
    sku: "LVS-APP-29",
    name: "Apple Cider Vinegar (With Mother)",
    brand: "CHEF SELECT PREMIUM",
    slug: "apple-cider-vinegar",
    category: "Wellness",
    form: "Liquid",
    tags: ["weight-loss", "detox", "digestion"],
    unitType: "ml",
    mrpPerUnit: 1.50,
    discountPercent: 26,
    weightOptions: [500],
    defaultWeight: 500,
    stock: 25,
    inStock: true,
    rating: 4.7,
    ratingCount: 280,
    gallery: ["/images/acv.jpg"],
    description: "Raw, unfiltered, organic apple cider vinegar containing complete 'mother' culture with acetobacter and protein strands, functioning as a comprehensive metabolic modulator. This fermented tonic delivers potent glycemic control through acetic acid-mediated glucose disposal enhancement while improving gut microbiome diversity through prebiotic inulin and probiotic synergy.",
benefits: [
  "Comprehensive Metabolic & Glycemic Modulation",
  "Enhances Glucose Disposal & Insulin Sensitivity",
  "Improves Gut Microbiome Diversity & Integrity",
  "Delivers Potent Systemic Detoxification Effects",
  "Boosts Mitochondrial Thermogenesis & Fat Oxidation"
],
usage: [
  { title: "Metabolic Optimization Protocol", icon: "fas fa-tachometer-alt", text: "Dilute 15ml (1 tablespoon) in 250ml water; consume 20 minutes before meals for glycemic control." },
  { title: "Digestive Health Enhancement", icon: "fas fa-stomach", text: "Use as salad dressing base or incorporate into daily culinary routine for sustained gut health support." },
  { title: "Detoxification Ritual", icon: "fas fa-recycle", text: "Consume morning tonic with lemon and cayenne for comprehensive hepatic detoxification support." }
],
nutritionDetails: [
  { label: "Probiotic Culture", value: "Complete 'Mother' Matrix", icon: "fas fa-bacteria" },
  { label: "Acetic Acid Concentration", value: "5% (Therapeutic)", icon: "fas fa-tint" },
  { label: "Electrolyte Potassium", value: "11mg/15ml", icon: "fas fa-atom" },
  { label: "Carbohydrate Profile", value: "0g Net (Fermented)", icon: "fas fa-ban" },
  { label: "Enzymatic Activity", value: "Amylase, Protease", icon: "fas fa-cogs" }
]
  },
  {
    id: 30,
    sku: "LVS-KAR-30",
    name: "Pure Bitter Gourd Vinegar (Karela Sirka)",
    brand: "CHEF SELECT PREMIUM",
    slug: "karela-sirka",
    category: "Wellness",
    form: "Liquid",
    tags: ["diabetes-control", "blood-purifier", "liver"],
    unitType: "ml",
    mrpPerUnit: 0.90,
    discountPercent: 29,
    weightOptions: [500],
    defaultWeight: 500,
    stock: 20,
    inStock: true,
    rating: 4.8,
    ratingCount: 150,
    gallery: ["/images/karela-sirka.jpg"],
   description: "Naturally fermented Momordica charantia extract through traditional vinegar mother process, delivering potent hypoglycemic effects through charantin and polypeptide-p mediators. This specialized tonic provides comprehensive hepatobiliary detoxification while enhancing pancreatic beta-cell function and improving peripheral insulin receptor sensitivity through unique bitter principle complexes.",
benefits: [
  "Potent Hypoglycemic Through Multiple Pathways",
  "Comprehensive Hepatobiliary Detoxification",
  "Enhances Pancreatic Beta-Cell Function",
  "Improves Peripheral Insulin Receptor Sensitivity",
  "Provides Anthelmintic & Intestinal Parasite Clearance"
],
usage: [
  { title: "Glycemic Management Protocol", icon: "fas fa-chart-line", text: "Take 15ml diluted in warm water twice daily, monitoring blood glucose levels regularly." },
  { title: "Hepatic Detoxification Therapy", icon: "fas fa-filter", text: "Consume 10ml each morning for 21-day liver cleansing protocol with ample hydration." },
  { title: "Digestive Parasite Clearance", icon: "fas fa-bug", text: "Use as part of antiparasitic protocol combined with other anthelmintic botanicals." }
],
nutritionDetails: [
  { label: "Active Hypoglycemic", value: "Charantin 0.2%", icon: "fas fa-pills" },
  { label: "Ascorbic Acid", value: "High (Antioxidant)", icon: "fas fa-lemon" },
  { label: "Elemental Iron", value: "Bioavailable Form", icon: "fas fa-magnet" },
  { label: "Thermic Value", value: "2 kcal (Minimal)", icon: "fas fa-thermometer-empty" },
  { label: "Bitter Principles", value: "Momordicin Complex", icon: "fas fa-leaf" }
]
  },
  {
    id: 31,
    sku: "LVS-ALM-31",
    name: "Pure Almond Oil (Roghan-e-Badam)",
    brand: "CHEF SELECT PREMIUM",
    slug: "almond-oil",
    category: "Medicinal Oils",
    form: "Liquid",
    tags: ["brain-health", "skin", "constipation"],
    unitType: "ml",
    mrpPerUnit: 11.00,
    discountPercent: 23,
    weightOptions: [100],
    defaultWeight: 100,
    stock: 18,
    inStock: true,
    rating: 4.9,
    ratingCount: 380,
    gallery: ["/images/almond-oil.jpg"],
   description: "100% cold-pressed Prunus dulcis kernel oil, preserving complete tocopherol and phytosterol profiles for comprehensive neurocognitive and dermatological benefits. This premium carrier oil enhances hippocampal synaptic plasticity through oleic acid-mediated membrane fluidity while delivering exceptional epidermal barrier restoration through linoleic acid and squalene synergy.",
benefits: [
  "Enhances Hippocampal Synaptic Plasticity & Memory",
  "Promotes Neurotransmitter Balance & Stress Resilience",
  "Superior Epidermal Barrier Restoration & Hydration",
  "Provides Gentle Peristaltic Stimulation & Lubrication",
  "Pediatric-Safe Dermal & Massage Therapy Agent"
],
usage: [
  { title: "Neurocognitive Enhancement Protocol", icon: "fas fa-brain", text: "Consume 5ml (1 teaspoon) with warm milk at bedtime for sustained cognitive benefits and sleep quality." },
  { title: "Dermatological Restoration Therapy", icon: "fas fa-allergies", text: "Apply as first-step oil cleansing or overnight treatment for compromised epidermal barrier function." },
  { title: "Infant Massage & Development", icon: "fas fa-baby", text: "Use as primary massage oil for neonatal and pediatric applications, supporting sensory integration." }
],
nutritionDetails: [
  { label: "Vitamin E Complex", value: "7mg α-Tocopherol", icon: "fas fa-capsules" },
  { label: "Magnesium Content", value: "Essential Cofactor", icon: "fas fa-atom" },
  { label: "Omega-6 Profile", value: "Linoleic Acid Rich", icon: "fas fa-percentage" },
  { label: "Lipid Matrix", value: "14g (Carrier Medium)", icon: "fas fa-oil-can" },
  { label: "Squalene Content", value: "Natural Emollient", icon: "fas fa-tint" }
]
  },
  {
    id: 32,
    sku: "LVS-KAS-32",
    name: "Chicory Water (Arq-e-Kasni)",
    brand: "CHEF SELECT PREMIUM",
    slug: "kasni-water",
    category: "Distillates",
    form: "Liquid",
    tags: ["liver-health", "kidney", "fever"],
    unitType: "ml",
    mrpPerUnit: 0.31,
    discountPercent: 28,
    weightOptions: [800],
    defaultWeight: 800,
    stock: 40,
    inStock: true,
    rating: 4.7,
    ratingCount: 190,
    gallery: ["/images/kasni.jpg"],
    description: "Hydro-distilled Cichorium intybus root essence through traditional copper apparatus, delivering potent hepatoprotective and choleretic actions. This specialized hydrosol provides comprehensive hepatic Phase II detoxification enzyme induction while offering significant diuretic and nephroprotective benefits through unique sesquiterpene lactone complexes and inulin oligosaccharides.",
benefits: [
  "Comprehensive Hepatic Phase II Detoxification Support",
  "Potent Choleretic & Gallbladder Function Enhancement",
  "Provides Renal Diuretic & Nephroprotective Actions",
  "Reduces Systemic Inflammatory Heat & Pyrexia",
  "Supports Gastrointestinal Mucosal Integrity"
],
usage: [
  { title: "Hepatic Detoxification Protocol", icon: "fas fa-filter", text: "Consume 60ml (1/4 cup) each morning on empty stomach for 30-day liver cleansing cycle." },
  { title: "Renal Support Therapy", icon: "fas fa-tint", text: "Take 30ml twice daily as gentle diuretic for edema management and urinary tract health." },
  { title: "Systemic Cooling Application", icon: "fas fa-snowflake", text: "Use during summer months or inflammatory conditions to reduce internal heat accumulation." }
],
nutritionDetails: [
  { label: "Distillation Method", value: "Copper Alembic Pure", icon: "fas fa-industry" },
  { label: "Thermic Impact", value: "0 kcal (Cooling)", icon: "fas fa-temperature-low" },
  { label: "Prebiotic Inulin", value: "Trace Oligosaccharides", icon: "fas fa-seedling" },
  { label: "Carbohydrate Profile", value: "0g (Non-Caloric)", icon: "fas fa-bread-slice" },
  { label: "Sesquiterpenes", value: "Lactucin Complex", icon: "fas fa-flask" }
]
  },
  {
    id: 33,
    sku: "LVS-CAS-33",
    name: "Pure Castor Oil (Roghan-e-Arandi)",
    brand: "CHEF SELECT PREMIUM",
    slug: "castor-oil",
    category: "Medicinal Oils",
    form: "Liquid",
    tags: ["laxative", "hair-growth", "joint-pain"],
    unitType: "ml",
    mrpPerUnit: 3.50,
    discountPercent: 28,
    weightOptions: [100],
    defaultWeight: 100,
    stock: 50,
    inStock: true,
    rating: 4.6,
    ratingCount: 220,
    gallery: ["/images/castor-oil.jpg"],
   description: "First cold-pressed Ricinus communis seed oil with 90% ricinoleic acid concentration, delivering potent prokinetic and trichological regenerative effects. This unique triglyceride provides strong intestinal peristaltic stimulation through prostaglandin EP3 receptor activation while enhancing eyelash and eyebrow follicular density through direct follicular penetration and prostaglandin analog activity.",
benefits: [
  "Potent Intestinal Prokinetic & Cathartic Action",
  "Enhances Eyelash & Eyebrow Follicular Density",
  "Provides Deep Joint & Articular Pain Relief",
  "Accelerates Heel Fissure & Keratosis Healing",
  "Rich in Unique Ricinoleic Acid Triglycerides"
],
usage: [
  { title: "Trichological Enhancement Protocol", icon: "fas fa-eye", text: "Apply with clean spoolie brush to eyelash and eyebrow roots nightly for 3-month growth cycle." },
  { title: "Orthopedic Pain Management", icon: "fas fa-bone", text: "Warm and massage into affected joints with gentle mobilization for osteoarthritis relief." },
  { title: "Dermatological Repair Therapy", icon: "fas fa-shoe-prints", text: "Apply thick layer to feet overnight with cotton socks for accelerated fissure healing." }
],
nutritionDetails: [
  { label: "Active Fatty Acid", value: "Ricinoleic Acid 90%", icon: "fas fa-tint" },
  { label: "Lipid Carrier", value: "14g (Therapeutic Medium)", icon: "fas fa-weight" },
  { label: "Energy Content", value: "120 kcal (Concentrated)", icon: "fas fa-bolt" },
  { label: "Vitamin E Profile", value: "γ-Tocopherol Present", icon: "fas fa-capsules" },
  { label: "Hexane-Free Certification", value: "Cold Pressed Only", icon: "fas fa-certificate" }
]
  },
  {
    id: 34,
    sku: "LVS-MUL-34",
    name: "Black Mulberry Syrup (Sharbat-e-Toot Siyah)",
    brand: "CHEF SELECT PREMIUM",
    slug: "mulberry-syrup",
    category: "Liquid Tonics",
    form: "Liquid",
    tags: ["throat-health", "cough", "immunity"],
    unitType: "ml",
    mrpPerUnit: 1.25,
    discountPercent: 5,
    weightOptions: [240],
    defaultWeight: 240,
    stock: 35,
    inStock: true,
    rating: 4.9,
    ratingCount: 610,
    gallery: ["/images/mulberry-syrup.jpg"],
   description: "Concentrated Morus nigra fruit extract syrup standardized for anthocyanin and resveratrol content, delivering potent oropharyngeal therapeutic effects. This specialized formulation provides immediate mucosal soothing and anti-inflammatory action for tonsillar and pharyngeal tissues while enhancing vocal cord lubrication and reducing laryngeal irritation through unique polyphenolic complexes.",
benefits: [
  "Immediate Oropharyngeal Mucosal Soothing & Protection",
  "Potent Antitussive for Dry & Spasmodic Cough Variants",
  "Reduces Tonsillar Hypertrophy & Inflammatory Edema",
  "Accelerates Oral Aphthous Ulcer & Stomatitis Healing",
  "Enhances Vocal Cord Lubrication & Phonatory Function"
],
usage: [
  { title: "Oropharyngeal Relief Protocol", icon: "fas fa-head-side-cough", text: "Take 15-30ml (1-2 tablespoons) undiluted, allowing slow pharyngeal coating without immediate water consumption." },
  { title: "Vocal Performance Support", icon: "fas fa-microphone-alt", text: "Consume 15ml before vocal performances or prolonged speaking engagements for cord protection." },
  { title: "Oral Mucosal Therapy", icon: "fas fa-tooth", text: "Apply directly to aphthous ulcers or canker sores for accelerated epithelial regeneration." }
],
nutritionDetails: [
  { label: "Anthocyanin Content", value: "High (Cyanidin-3-Glucoside)", icon: "fas fa-palette" },
  { label: "Elemental Iron", value: "1.8mg (Heme Support)", icon: "fas fa-anchor" },
  { label: "Carbohydrate Matrix", value: "12g (Syrup Base)", icon: "fas fa-weight" },
  { label: "Energy Delivery", value: "50 kcal (Therapeutic)", icon: "fas fa-bolt" },
  { label: "Resveratrol Content", value: "Natural Source", icon: "fas fa-wine-bottle" }
]
  },
  {
    id: 35,
    sku: "LVS-FEN-35",
    name: "Pure Fennel Water (Arq-e-Badiyan)",
    brand: "CHEF SELECT PREMIUM",
    slug: "fennel-water",
    category: "Distillates",
    form: "Liquid",
    tags: ["digestion", "bloating", "weight-loss"],
    unitType: "ml",
    mrpPerUnit: 0.27,
    discountPercent: 27,
    weightOptions: [800],
    defaultWeight: 800,
    stock: 45,
    inStock: true,
    rating: 4.8,
    ratingCount: 300,
    gallery: ["/images/fennel-water.jpg"],
   description: "Hydro-distilled Foeniculum vulgare seed essence through traditional copper alembics, delivering comprehensive carminative and gastrointestinal prokinetic effects. This specialized hydrosol provides immediate relief from functional dyspepsia and infantile colic through smooth muscle spasmolytic action while supporting metabolic thermogenesis through unique anethole-mediated pathways.",
benefits: [
  "Comprehensive Gastrointestinal Prokinetic & Carminative",
  "Provides Immediate Infantile Colic & Gas Relief",
  "Enhances Metabolic Thermogenesis & Weight Management",
  "Delivers Natural Diuretic & Renal Flush Support",
  "Safe for Neonatal & Pediatric Digestive Applications"
],
usage: [
  { title: "Digestive Optimization Protocol", icon: "fas fa-stomach", text: "Consume 60ml (1/4 cup) 20 minutes after meals for enhanced gastric emptying and reduced bloating." },
  { title: "Pediatric Colic Management", icon: "fas fa-baby", text: "Administer 5-10ml diluted in feed or water for infant gas and colic symptom relief." },
  { title: "Metabolic Support Therapy", icon: "fas fa-running", text: "Take 30ml twice daily as part of comprehensive weight management protocol." }
],
nutritionDetails: [
  { label: "Thermic Impact", value: "0 kcal (Non-Caloric)", icon: "fas fa-thermometer-empty" },
  { label: "Active Phenylpropanoid", value: "Anethole Present", icon: "fas fa-atom" },
  { label: "Carbohydrate Profile", value: "0g (Pure Hydrosol)", icon: "fas fa-ban" },
  { label: "Distillation Source", value: "Seed Essence Only", icon: "fas fa-seedling" },
  { label: "Alcohol Content", value: "0% (Traditional)", icon: "fas fa-wine-glass-alt" }
]
  },
  {
    id: 36,
    sku: "LVS-FOR-36",
    name: "Wild Forest Honey (Chota Shahad)",
    brand: "CHEF SELECT PREMIUM",
    slug: "forest-honey",
    category: "Liquid Tonics",
    form: "Liquid",
    tags: ["immunity", "cough", "nutrition"],
    unitType: "g",
    mrpPerUnit: 7.20,
    discountPercent: 16,
    weightOptions: [250],
    defaultWeight: 250,
    stock: 10,
    inStock: true,
    rating: 4.9,
    ratingCount: 250,
    gallery: ["/images/forest-honey.jpg"],
   description: "Raw, unheated multifloral forest honey from pristine Himalayan ecosystems, preserving complete enzymatic profile and pollen diversity. This wildcrafted apiarian treasure delivers exceptional antioxidant protection through diverse flavonoid complexes while providing natural antitussive and immunomodulatory benefits through unique propolis and royal jelly contaminants from natural hives.",
benefits: [
  "Exceptional Antioxidant Protection Through Diverse Flavonoids",
  "Potent Natural Antitussive & Respiratory Soothing Action",
  "Preserves Complete Enzymatic & Pollen Biodiversity",
  "Enhances Hippocampal Function & Memory Consolidation",
  "Provides Natural Pre-Exercise Glycogen Loading Support"
],
usage: [
  { title: "Immunological Priming Protocol", icon: "fas fa-shield-alt", text: "Consume 10g (2 teaspoons) daily to build comprehensive immune resilience through pollen diversity." },
  { title: "Athletic Performance Support", icon: "fas fa-running", text: "Take 20g 30 minutes before endurance activities for sustained glycogen release and energy." },
  { title: "Cognitive Enhancement Therapy", icon: "fas fa-brain", text: "Use as natural sweetener in herbal teas for combined nootropic and energy benefits." }
],
nutritionDetails: [
  { label: "Enzymatic Activity", value: "Diastase, Invertase High", icon: "fas fa-cogs" },
  { label: "Mineral Diversity", value: "Iron, Copper, Manganese", icon: "fas fa-gem" },
  { label: "Energy Profile", value: "60 kcal (Complex Release)", icon: "fas fa-bolt" },
  { label: "Pollen Content", value: "Diverse Forest Sources", icon: "fas fa-leaf" },
  { label: "Processing Integrity", value: "Raw & Unheated", icon: "fas fa-fire" }
]
  },
  {
    id: 37,
    sku: "LVS-MIN-37",
    name: "Mint Distillate (Arq-e-Pudina)",
    brand: "CHEF SELECT PREMIUM",
    slug: "mint-water",
    category: "Distillates",
    form: "Liquid",
    tags: ["nausea", "stomach-pain", "cooling"],
    unitType: "ml",
    mrpPerUnit: 0.24,
    discountPercent: 26,
    weightOptions: [800],
    defaultWeight: 800,
    stock: 50,
    inStock: true,
    rating: 4.8,
    ratingCount: 340,
    gallery: ["/images/mint-water.jpg"],
   description: "Triple hydro-distilled Mentha spp. leaf essence capturing 40% retained menthol concentration, delivering immediate gastrointestinal and thermoregulatory benefits. This specialized hydrosol provides rapid relief from nausea and motion sickness through vestibular system modulation while offering significant gastric pain relief through smooth muscle spasmolytic and cooling counterirritant actions.",
benefits: [
  "Rapid Relief from Nausea & Vestibular Disturbances",
  "Immediate Gastric Pain & Spasmolytic Action",
  "Delivers Intense Systemic Cooling & Thermoregulation",
  "Provides Natural Breath Freshening & Oral Hygiene",
  "Effective Motion Sickness & Vertigo Management"
],
usage: [
  { title: "Gastrointestinal Rescue Protocol", icon: "fas fa-stomach", text: "Consume 60ml (1/4 cup) at onset of nausea, gastric pain, or dyspeptic symptoms." },
  { title: "Thermoregulation Therapy", icon: "fas fa-temperature-low", text: "Take 30ml diluted in cool water during heat stress or fever conditions for internal cooling." },
  { title: "Travel Wellness Support", icon: "fas fa-car-side", text: "Sip 30ml 30 minutes before travel and during journey for motion sickness prevention." }
],
nutritionDetails: [
  { label: "Active Monoterpene", value: "Menthol 40% Retention", icon: "fas fa-snowflake" },
  { label: "Thermic Impact", value: "0 kcal (Cooling Agent)", icon: "fas fa-temperature-low" },
  { label: "Carbohydrate Profile", value: "0g (Pure Essence)", icon: "fas fa-ban" },
  { label: "Lipid Content", value: "0g (Hydrosol Only)", icon: "fas fa-oil-can" },
  { label: "Distillation Quality", value: "Triple Distilled", icon: "fas fa-industry" }
]
  },
  {
    id: 38,
    sku: "LVS-SES-38",
    name: "Cold Pressed Sesame Oil (Roghan-e-Kunjad)",
    brand: "CHEF SELECT PREMIUM",
    slug: "sesame-oil",
    category: "Medicinal Oils",
    form: "Liquid",
    tags: ["massage", "bone-health", "cooking"],
    unitType: "ml",
    mrpPerUnit: 2.00,
    discountPercent: 24,
    weightOptions: [250, 500],
    defaultWeight: 250,
    stock: 25,
    inStock: true,
    rating: 4.6,
    ratingCount: 120,
    gallery: ["/images/sesame-oil.jpg"],
    description: "Traditional wood-pressed Sesamum indicum seed oil preserving complete sesamin and sesamolin lignan complexes, delivering exceptional osteogenic and dermatological benefits. This premium carrier oil provides comprehensive bone mineral density support through enhanced calcium bioavailability while offering deep articular and muscular penetration for therapeutic massage applications.",
benefits: [
  "Enhances Bone Mineral Density Through Calcium Bioavailability",
  "Provides Deep Articular & Muscular Penetration for Massage",
  "Delivers Superior Hair Shaft Conditioning & Protection",
  "Modulates Blood Pressure Through Natural ACE Inhibition",
  "Rich in Zinc-Copper Synergy for Connective Tissue Health"
],
usage: [
  { title: "Orthopedic Massage Therapy", icon: "fas fa-hands", text: "Warm 30ml oil and apply with firm massage strokes for joint mobility and osteoarthritis management." },
  { title: "Trichological Conditioning Protocol", icon: "fas fa-female", text: "Apply as pre-shampoo treatment for 2 hours or overnight for deep hair shaft penetration and conditioning." },
  { title: "Culinary & Therapeutic Cooking", icon: "fas fa-utensils", text: "Use for light sautéing or finishing due to high smoke point and lignan preservation." }
],
nutritionDetails: [
  { label: "Active Lignans", value: "Sesamin, Sesamolin", icon: "fas fa-atom" },
  { label: "Lipid Carrier", value: "14g (Polyunsaturated Base)", icon: "fas fa-oil-can" },
  { label: "Omega-6 Profile", value: "Linoleic Acid Rich", icon: "fas fa-percentage" },
  { label: "Energy Content", value: "120 kcal (Dense)", icon: "fas fa-bolt" },
  { label: "Tocopherol Complex", value: "γ-Tocopherol Dominant", icon: "fas fa-capsules" }
]
  },
  {
    id: 39,
    sku: "LVS-BAN-39",
    name: "Banafsha Syrup (Sharbat-e-Banafsha)",
    brand: "CHEF SELECT PREMIUM",
    slug: "banafsha-syrup",
    category: "Liquid Tonics",
    form: "Liquid",
    tags: ["chest-congestion", "fever", "sleep"],
    unitType: "ml",
    mrpPerUnit: 1.45,
    discountPercent: 20,
    weightOptions: [240],
    defaultWeight: 240,
    stock: 22,
    inStock: true,
    rating: 4.7,
    ratingCount: 95,
    gallery: ["/images/banafsha-syrup.jpg"],
    description: "Concentrated Viola odorata flower extract syrup standardized for saponin and salicylic acid content, delivering comprehensive respiratory and febrifuge benefits. This traditional formulation provides potent mucolytic and expectorant action for stubborn bronchial congestion while offering natural antipyretic effects through prostaglandin synthesis modulation and nervous system calming.",
benefits: [
  "Potent Mucolytic & Expectorant for Stubborn Congestion",
  "Provides Natural Antipyretic Through Prostaglandin Modulation",
  "Promotes Restorative Sleep & Nervous System Calming",
  "Reduces Anxiety & Corticosteroid-Like Calming Effects",
  "Pure Violet Flower Anthocyanin & Flavonoid Complex"
],
usage: [
  { title: "Respiratory Clearance Protocol", icon: "fas fa-lungs", text: "Mix 15-30ml with hot herbal tea; consume slowly for maximum pharyngeal and bronchial coating." },
  { title: "Febrifuge Management Therapy", icon: "fas fa-thermometer-half", text: "Take 15ml every 4-6 hours during febrile illnesses for temperature modulation and comfort." },
  { title: "Sleep Enhancement Application", icon: "fas fa-bed", text: "Consume 15ml 30 minutes before bedtime for nervous system calming and sleep architecture improvement." }
],
nutritionDetails: [
  { label: "Active Saponins", value: "Viola-Saponin Complex", icon: "fas fa-flask" },
  { label: "Energy Content", value: "45 kcal (Syrup Base)", icon: "fas fa-bolt" },
  { label: "Lipid Profile", value: "0g (Water-Based)", icon: "fas fa-tint" },
  { label: "Carbohydrate Source", value: "Therapeutic Syrup Base", icon: "fas fa-weight" },
  { label: "Anthocyanin Profile", value: "Violet Pigments", icon: "fas fa-palette" }
]
  },
  {
    id: 40,
    sku: "LVS-AJW-40",
    name: "Pure Ajwain Water (Arq-e-Ajwain)",
    brand: "CHEF SELECT PREMIUM",
    slug: "ajwain-water",
    category: "Distillates",
    form: "Liquid",
    tags: ["gastric", "weight-loss", "period-pain"],
    unitType: "ml",
    mrpPerUnit: 0.25,
    discountPercent: 25,
    weightOptions: [800],
    defaultWeight: 800,
    stock: 40,
    inStock: true,
    rating: 4.7,
    ratingCount: 210,
    gallery: ["/images/ajwain-water.jpg"],
    description: "Hydro-distilled Trachyspermum ammi seed essence through traditional copper alembics, delivering potent gastrointestinal and metabolic benefits. This specialized hydrosol provides immediate relief from functional dyspepsia and visceral pain through thymol-mediated smooth muscle relaxation while enhancing metabolic thermogenesis through β-oxidation stimulation and lipolytic enzyme activation.",
benefits: [
  "Immediate Relief from Functional Dyspepsia & Visceral Pain",
  "Enhances Metabolic Thermogenesis & β-Oxidation",
  "Reduces Dysmenorrhea & Uterine Spasmodic Pain",
  "Modulates Serum Lipid Profile & Cholesterol Metabolism",
  "Supports Postpartum Uterine Involution & Cleansing"
],
usage: [
  { title: "Gastrointestinal Relief Protocol", icon: "fas fa-stomach", text: "Consume 60ml (1/4 cup) after heavy meals or during episodes of gastric distress and bloating." },
  { title: "Metabolic Activation Therapy", icon: "fas fa-fire", text: "Take 30ml twice daily as part of comprehensive weight management and metabolic optimization." },
  { title: "Gynecological Support Application", icon: "fas fa-female", text: "Use during menstrual cycle for cramp relief or postpartum for uterine tone restoration." }
],
nutritionDetails: [
  { label: "Active Monoterpene", value: "Thymol High Concentration", icon: "fas fa-atom" },
  { label: "Thermic Impact", value: "0 kcal (Metabolic Stimulant)", icon: "fas fa-running" },
  { label: "Carbohydrate Profile", value: "0g (Pure Distillate)", icon: "fas fa-ban" },
  { label: "Processing Method", value: "Seed Hydro-Distillation", icon: "fas fa-industry" },
  { label: "Alcohol Content", value: "0% (Traditional Hydrosol)", icon: "fas fa-wine-glass-alt" }
]
  },
  {
    id: 41,
    sku: "LVS-PUM-41",
    name: "Pure Pumpkin Seed Oil (Roghan-e-Kadu)",
    brand: "CHEF SELECT PREMIUM",
    slug: "pumpkin-seed-oil",
    category: "Medicinal Oils",
    form: "Liquid",
    tags: ["hair-growth", "sleep-aid", "prostate-health"],
    unitType: "ml",
    mrpPerUnit: 8.00,
    discountPercent: 19,
    weightOptions: [100],
    defaultWeight: 100,
    stock: 15,
    inStock: true,
    rating: 4.8,
    ratingCount: 88,
    gallery: ["/images/pumpkin-oil.jpg"],
    description: "First cold-pressed Cucurbita pepo seed oil standardized for 10% zinc content, delivering comprehensive neurological and trichological benefits through unique delta-7-sterol complexes. This specialized oleoresin provides potent GABAergic modulation for sleep architecture enhancement while stimulating scalp angiogenesis for hair follicular revitalization and supporting prostate health through 5-alpha-reductase inhibition.",
benefits: [
  "Potent GABAergic Modulation & Sleep Architecture Enhancement",
  "Stimulates Scalp Angiogenesis & Hair Follicular Revitalization",
  "Provides Comprehensive Prostate & Bladder Health Support",
  "Delivers Anxiolytic & Stress Resilience Through Tryptophan Metabolism",
  "Rich in Bioavailable Zinc & Delta-7-Sterol Complexes"
],
usage: [
  { title: "Sleep Optimization Protocol", icon: "fas fa-bed", text: "Massage 10ml into scalp and soles of feet 30 minutes before bedtime for enhanced sleep induction and quality." },
  { title: "Trichological Regeneration Therapy", icon: "fas fa-hands-helping", text: "Apply directly to hair roots daily for 3 months to stimulate dormant follicles and reduce hair miniaturization." },
  { title: "Urological Health Support", icon: "fas fa-male", text: "Consume 5ml daily with meals for comprehensive prostate and urinary tract support through phytosterol action." }
],
nutritionDetails: [
  { label: "Elemental Zinc", value: "10mg/ml (High Bioavailability)", icon: "fas fa-atom" },
  { label: "Magnesium Content", value: "Rich (Neuromuscular)", icon: "fas fa-dumbbell" },
  { label: "Lipid Matrix", value: "14g (Phytosterol Carrier)", icon: "fas fa-weight" },
  { label: "Vitamin E Complex", value: "Mixed Tocopherols", icon: "fas fa-capsules" },
  { label: "Delta-7-Sterols", value: "Unique Pumpkin Profile", icon: "fas fa-seedling" }
]
  },
  {
    id: 42,
    sku: "LVS-FOR-42",
    name: "Triple Distilled Water (Arq-e-Maul Laham)",
    brand: "CHEF SELECT PREMIUM",
    slug: "fortified-water",
    category: "Distillates",
    form: "Liquid",
    tags: ["stamina", "organ-health", "tonic"],
    unitType: "ml",
    mrpPerUnit: 0.68,
    discountPercent: 18,
    weightOptions: [800],
    defaultWeight: 800,
    stock: 10,
    inStock: true,
    rating: 4.9,
    ratingCount: 45,
    gallery: ["/images/maul-laham.jpg"],
    description: "Triple hydro-distilled fortified vitality tonic based on traditional Unani pharmacopoeia principles, delivering comprehensive organotrophic nourishment through mineral-enriched aqueous matrix. This specialized hydrosol provides myocardial contractility enhancement through electrolyte optimization while supporting cerebral perfusion and neuroenergetics for sustained physical and cognitive performance enhancement.",
benefits: [
  "Comprehensive Organotrophic Nourishment & Vitality Enhancement",
  "Enhances Myocardial Contractility & Cardiac Output",
  "Supports Cerebral Perfusion & Neuroenergetic Optimization",
  "Increases Physical Stamina & Mitochondrial Biogenesis",
  "Accelerates Convalescence & Post-Illness Recovery"
],
usage: [
  { title: "Vitality Enhancement Protocol", icon: "fas fa-heartbeat", text: "Consume 125ml (1/2 cup) each morning on empty stomach for comprehensive organ system nourishment." },
  { title: "Cardiac Support Therapy", icon: "fas fa-heart", text: "Take 60ml twice daily as adjunctive support for cardiovascular function and myocardial efficiency." },
  { title: "Recovery Acceleration Protocol", icon: "fas fa-user-md", text: "Use during convalescence from illness or surgery to accelerate tissue repair and strength restoration." }
],
nutritionDetails: [
  { label: "Mineral Enrichment", value: "Electrolyte Fortified", icon: "fas fa-gem" },
  { label: "Protein Traces", value: "Amino Acid Presence", icon: "fas fa-dna" },
  { label: "Energy Content", value: "5 kcal (Minimal)", icon: "fas fa-bolt" },
  { label: "Carbohydrate Profile", value: "0g (Pure Hydrosol)", icon: "fas fa-ban" },
  { label: "Distillation Method", value: "Triple Fortified", icon: "fas fa-industry" }
]
  },
  {
    id: 43,
    sku: "LVS-COC-43",
    name: "Pure Coconut Oil (Roghan-e-Naryal)",
    brand: "CHEF SELECT PREMIUM",
    slug: "coconut-oil",
    category: "Medicinal Oils",
    form: "Liquid",
    tags: ["hair-care", "skin", "cooking"],
    unitType: "ml",
    mrpPerUnit: 1.80,
    discountPercent: 22,
    weightOptions: [250, 500],
    defaultWeight: 250,
    stock: 60,
    inStock: true,
    rating: 4.8,
    ratingCount: 750,
    gallery: ["/images/coconut-oil.jpg"],
    description: "100% cold-pressed Cocos nucifera kernel oil preserving complete medium-chain triglyceride (MCT) profile, delivering comprehensive metabolic and dermatological benefits through unique lauric acid matrix. This versatile oleoresin provides rapid energy substrate availability through hepatic ketogenesis while offering superior hair shaft penetration and oral microbiome modulation through monolaurin formation.",
benefits: [
  "Provides Rapid Energy Substrate Through Hepatic Ketogenesis",
  "Superior Hair Shaft Penetration & Protein Loss Reduction",
  "Modulates Oral Microbiome Through Monolaurin Formation",
  "Restores Epidermal Barrier Function in Eczematous Conditions",
  "Delivers Thermostable Cooking Medium for Ketogenic Protocols"
],
usage: [
  { title: "Oral Microbiome Protocol", icon: "fas fa-teeth", text: "Swish 15ml for 15-20 minutes each morning for comprehensive oral detoxification and microbiome balance." },
  { title: "Trichological Intensive Therapy", icon: "fas fa-female", text: "Apply as overnight pre-shampoo treatment for deep protein retention and hair shaft strengthening." },
  { title: "Metabolic Enhancement Application", icon: "fas fa-burn", text: "Use as primary cooking oil or add to beverages for sustained ketone production and energy." }
],
nutritionDetails: [
  { label: "MCT Profile", value: "Lauric Acid 50%", icon: "fas fa-chart-pie" },
  { label: "Processing Integrity", value: "Cold-Pressed Only", icon: "fas fa-snowflake" },
  { label: "Lipid Carrier", value: "14g (Saturated Medium)", icon: "fas fa-weight" },
  { label: "Energy Density", value: "121 kcal (Ketogenic)", icon: "fas fa-bolt" },
  { label: "Vitamin E Content", value: "Tocotrienol Rich", icon: "fas fa-capsules" }
]
  },  {
    id: 44,
    sku: "LVS-GIN-44",
    name: "Ginger Distillate (Arq-e-Adrak)",
    brand: "CHEF SELECT PREMIUM",
    slug: "ginger-water",
    category: "Distillates",
    form: "Liquid",
    tags: ["joint-pain", "digestion", "cold-relief"],
    unitType: "ml",
    mrpPerUnit: 0.30,
    discountPercent: 25,
    weightOptions: [800],
    defaultWeight: 800,
    stock: 25,
    inStock: true,
    rating: 4.6,
    ratingCount: 130,
    gallery: ["/images/ginger-water.jpg"],
   description: "Hydro-distilled Zingiber officinale rhizome essence capturing complete gingerol and shogaol profiles, delivering comprehensive gastrointestinal and musculoskeletal benefits. This specialized hydrosol provides potent prokinetic and antiemetic actions through 5-HT3 receptor modulation while offering significant articular pain relief through COX-2 inhibition and respiratory mucolytic effects through gingerol-mediated ciliary stimulation.",
benefits: [
  "Potent Prokinetic & Antiemetic Through 5-HT3 Modulation",
  "Provides Significant Articular Pain Relief via COX-2 Inhibition",
  "Delivers Respiratory Mucolytic & Ciliary Stimulation",
  "Relieves Nausea in Pregnancy & Chemotherapy Settings",
  "Offers Systemic Warming & Vasodilatory Effects"
],
usage: [
  { title: "Gastrointestinal Optimization Protocol", icon: "fas fa-stomach", text: "Consume 60ml (1/4 cup) 20 minutes before meals for enhanced gastric emptying and reduced dyspepsia." },
  { title: "Musculoskeletal Pain Management", icon: "fas fa-bone", text: "Take 30ml twice daily as adjunctive therapy for osteoarthritis and inflammatory joint conditions." },
  { title: "Respiratory Support Therapy", icon: "fas fa-head-side-cough", text: "Mix with honey and warm water for chest congestion relief and enhanced mucociliary clearance." }
],
nutritionDetails: [
  { label: "Active Gingerols", value: "6-Gingerol Standardized", icon: "fas fa-fire" },
  { label: "Thermic Impact", value: "0 kcal (Warming Agent)", icon: "fas fa-temperature-high" },
  { label: "Lipid Content", value: "0g (Pure Hydrosol)", icon: "fas fa-tint" },
  { label: "Distillation Source", value: "Rhizome Essence", icon: "fas fa-seedling" },
  { label: "Shogaol Content", value: "Dehydrated Metabolites", icon: "fas fa-leaf" }
]
  },
  {
    id: 45,
    sku: "LVS-CUM-45",
    name: "Cumin Distillate (Arq-e-Zeera)",
    brand: "CHEF SELECT PREMIUM",
    slug: "cumin-water",
    category: "Distillates",
    form: "Liquid",
    tags: ["weight-loss", "gas-relief", "detox"],
    unitType: "ml",
    mrpPerUnit: 0.25,
    discountPercent: 25,
    weightOptions: [800],
    defaultWeight: 800,
    stock: 40,
    inStock: true,
    rating: 4.6,
    ratingCount: 160,
    gallery: ["/images/cumin-water.jpg"],
    description: "Hydro-distilled Cuminum cyminum seed essence delivering comprehensive metabolic and gastrointestinal benefits through unique cuminaldehyde complexes. This specialized hydrosol provides potent thermogenic effects through mitochondrial uncoupling protein activation while enhancing digestive enzyme secretion and offering significant bloating relief through carminative and antispasmodic actions.",
benefits: [
  "Potent Thermogenic Through Mitochondrial UCP Activation",
  "Enhances Digestive Enzyme Secretion & Pancreatic Function",
  "Provides Significant Bloating Relief via Carminative Action",
  "Delivers Systemic Detoxification & Xenobiotic Clearance",
  "Modulates Glycemic Response Through Insulin Sensitization"
],
usage: [
  { title: "Metabolic Activation Protocol", icon: "fas fa-fire", text: "Consume 60ml first thing each morning to stimulate basal metabolic rate and thermogenesis." },
  { title: "Digestive Support Therapy", icon: "fas fa-stomach", text: "Take 30ml after meals for enhanced enzyme secretion and reduced postprandial discomfort." },
  { title: "Detoxification Application", icon: "fas fa-filter", text: "Use as part of comprehensive detox protocol for enhanced hepatic Phase II enzyme function." }
],
nutritionDetails: [
  { label: "Active Aldehyde", value: "Cuminaldehyde Complex", icon: "fas fa-flask" },
  { label: "Antioxidant Capacity", value: "Moderate ORAC", icon: "fas fa-shield-alt" },
  { label: "Thermic Impact", value: "0 kcal (Metabolic Stimulant)", icon: "fas fa-running" },
  { label: "Elemental Iron", value: "Trace Bioavailable", icon: "fas fa-magnet" },
  { label: "Carbohydrate Profile", value: "0g (Pure Essence)", icon: "fas fa-ban" }
]
  },
  {
    id: 46,
    sku: "LVS-MUS-46",
    name: "Pure Mustard Oil (Roghan-e-Sarson)",
    brand: "CHEF SELECT PREMIUM",
    slug: "mustard-oil",
    category: "Medicinal Oils",
    form: "Liquid",
    tags: ["massage", "hair-care", "cooking"],
    unitType: "ml",
    mrpPerUnit: 0.70,
    discountPercent: 20,
    weightOptions: [500, 1000],
    defaultWeight: 500,
    stock: 80,
    inStock: true,
    rating: 4.7,
    ratingCount: 890,
    gallery: ["/images/mustard-oil.jpg"],
   description: "Traditional wood-pressed Brassica juncea seed oil through ancestral kohlu process, preserving complete allyl isothiocyanate and erucic acid profiles. This specialized oleoresin provides potent musculoskeletal pain relief through counterirritant and rubefacient actions while offering trichological benefits through scalp vasodilation and natural hair pigment preservation through antioxidant protection.",
benefits: [
  "Potent Musculoskeletal Pain Relief Through Counterirritant Action",
  "Preserves Natural Hair Pigment Through Antioxidant Protection",
  "Provides Deep Warming Vasodilation for Winter Massage",
  "Delieves Chest Congestion Through Expectorant Properties",
  "Serves as Natural Insect Repellent & Topical Antimicrobial"
],
usage: [
  { title: "Orthopedic Massage Therapy", icon: "fas fa-hands", text: "Warm and massage into sore muscles and joints with firm strokes for deep penetrating relief." },
  { title: "Trichological Preservation Protocol", icon: "fas fa-palette", text: "Mix with other carrier oils and apply to scalp regularly to prevent premature melanin depletion." },
  { title: "Respiratory Topical Application", icon: "fas fa-lungs", text: "Apply as chest rub with eucalyptus for bronchial congestion relief during respiratory infections." }
],
nutritionDetails: [
  { label: "Isothiocyanate Profile", value: "Allyl Isothiocyanate", icon: "fas fa-biohazard" },
  { label: "Vitamin E Content", value: "Mixed Tocopherols", icon: "fas fa-capsules" },
  { label: "Lipid Matrix", value: "14g (Traditional Carrier)", icon: "fas fa-weight" },
  { label: "Energy Density", value: "124 kcal (Dense Nutrient)", icon: "fas fa-bolt" },
  { label: "Omega-3 Presence", value: "ALA Present", icon: "fas fa-fish" }
]
  },
  {
    id: 47,
    sku: "LVS-LIN-47",
    name: "Cold Pressed Linseed Oil (Alsi Oil)",
    brand: "CHEF SELECT PREMIUM",
    slug: "linseed-oil",
    category: "Medicinal Oils",
    form: "Liquid",
    tags: ["joint-stiffness", "heart-health", "omega-3"],
    unitType: "ml",
    mrpPerUnit: 2.00,
    discountPercent: 20,
    weightOptions: [250],
    defaultWeight: 250,
    stock: 20,
    inStock: true,
    rating: 4.7,
    ratingCount: 90,
    gallery: ["/images/alsi-oil.jpg"],
    description: "First cold-pressed Linum usitatissimum seed oil standardized for 60% alpha-linolenic acid (ALA) content, delivering comprehensive anti-inflammatory and neurological benefits. This specialized oleoresin provides potent articular lubrication through prostaglandin precursor modulation while supporting cardiovascular health through endothelial function enhancement and offering neurological protection through neuronal membrane fluidity optimization.",
benefits: [
  "Provides Comprehensive Anti-Inflammatory Through ALA Conversion",
  "Enhances Articular Lubrication & Joint Mobility",
  "Supports Cardiovascular Endothelial Function",
  "Offers Neurological Protection Through Membrane Fluidity",
  "Delivers Natural Analgesic Effects for Chronic Pain Conditions"
],
usage: [
  { title: "Articular Health Protocol", icon: "fas fa-bone", text: "Consume 5ml daily or use for gentle joint massage to reduce stiffness and improve mobility." },
  { title: "Cardiovascular Support Therapy", icon: "fas fa-heart", text: "Add to smoothies or salads as primary omega-3 source for endothelial health and lipid modulation." },
  { title: "Neurological Maintenance", icon: "fas fa-brain", text: "Incorporate into daily regimen for sustained neuronal membrane integrity and cognitive function." }
],
nutritionDetails: [
  { label: "Omega-3 Concentration", value: "7g ALA/15ml (High)", icon: "fas fa-percentage" },
  { label: "Lipid Carrier", value: "14g (PUFA Dominant)", icon: "fas fa-weight" },
  { label: "Energy Content", value: "120 kcal (Essential Fatty)", icon: "fas fa-bolt" },
  { label: "Processing Method", value: "Cold-Pressed Protected", icon: "fas fa-snowflake" },
  { label: "Lignan Content", value: "SDG Present", icon: "fas fa-leaf" }
]
  },
  {
    id: 48,
    sku: "LVS-DIL-48",
    name: "Dill Water (Arq-e-Soya)",
    brand: "CHEF SELECT PREMIUM",
    slug: "dill-water",
    category: "Distillates",
    form: "Liquid",
    tags: ["infant-colic", "digestion", "gas-relief"],
    unitType: "ml",
    mrpPerUnit: 0.23,
    discountPercent: 22,
    weightOptions: [800],
    defaultWeight: 800,
    stock: 45,
    inStock: true,
    rating: 4.8,
    ratingCount: 140,
    gallery: ["/images/dill-water.jpg"],
   description: "Hydro-distilled Anethum graveolens seed essence delivering specialized pediatric and gastrointestinal benefits through carvone and limonene complexes. This gentle hydrosol provides immediate relief from infantile colic through smooth muscle spasmolytic action while offering comprehensive digestive support for all ages through prokinetic and carminative effects without central nervous system depression.",
benefits: [
  "Immediate Relief from Infantile Colic & Paroxysmal Crying",
  "Provides Rapid Gas Relief Through Carminative Action",
  "Enhances Milk Digestion & Lactose Tolerance in Infants",
  "Calms Gastrointestinal Spasms & Hyperperistalsis",
  "Promotes Restful Sleep Through Digestive Comfort"
],
usage: [
  { title: "Pediatric Colic Management Protocol", icon: "fas fa-baby", text: "Administer 5-10ml diluted in feed or water at onset of colic symptoms for rapid relief." },
  { title: "Adult Digestive Support", icon: "fas fa-stomach", text: "Consume 30ml after meals for chronic bloating and functional gastrointestinal discomfort." },
  { title: "Lactation Support Application", icon: "fas fa-female", text: "Take regularly to enhance milk quality and reduce infant digestive discomfort during nursing." }
],
nutritionDetails: [
  { label: "Thermic Impact", value: "0 kcal (Non-Caloric)", icon: "fas fa-temperature-low" },
  { label: "Active Monoterpenes", value: "Carvone, Limonene", icon: "fas fa-atom" },
  { label: "Distillation Source", value: "Pure Seed Essence", icon: "fas fa-seedling" },
  { label: "Alcohol Content", value: "None (Pediatric Safe)", icon: "fas fa-ban" },
  { label: "Carbohydrate Profile", value: "0g (Hydrosol Only)", icon: "fas fa-tint" }
]
  },
  {
    id: 49,
    sku: "LVS-BOR-49",
    name: "Borage Water (Arq-e-Gawzaban)",
    brand: "CHEF SELECT PREMIUM",
    slug: "borage-water",
    category: "Distillates",
    form: "Liquid",
    tags: ["stress-relief", "heart-palpitation", "anxiety"],
    unitType: "ml",
    mrpPerUnit: 0.35,
    discountPercent: 28,
    weightOptions: [800],
    defaultWeight: 800,
    stock: 15,
    inStock: true,
    rating: 4.9,
    ratingCount: 75,
    gallery: ["/images/borage-water.jpg"],
   description: "Hydro-distilled Borago officinalis flower essence through traditional copper alembics, delivering comprehensive cardiocerebral and neuroendocrine benefits. This specialized hydrosol provides potent anxiolytic effects through GABA receptor modulation while stabilizing cardiac rhythm through myocardial electrolyte balance and offering significant stress resilience through hypothalamic-pituitary-adrenal axis regulation.",
benefits: [
  "Potent Anxiolytic Through GABA Receptor Modulation",
  "Stabilizes Cardiac Rhythm & Myocardial Excitability",
  "Calms Nervous System Hyperactivity & Psychosomatic Stress",
  "Reduces Systemic Heat & Inflammatory Pitta Manifestations",
  "Enhances Spiritual Wellness & Meditative States"
],
usage: [
  { title: "Anxiety Management Protocol", icon: "fas fa-brain", text: "Consume 60ml (1/4 cup) during acute anxiety episodes or as daily maintenance for nervous system stability." },
  { title: "Cardiac Rhythm Support", icon: "fas fa-heartbeat", text: "Take 30ml twice daily for palpitation management and myocardial electrical stability." },
  { title: "Meditative Enhancement Application", icon: "fas fa-spa", text: "Use during meditation practices or spiritual rituals for enhanced focus and tranquility." }
],
nutritionDetails: [
  { label: "Electrolyte Profile", value: "Potassium Enriched", icon: "fas fa-atom" },
  { label: "Thermic Impact", value: "0 kcal (Cooling Agent)", icon: "fas fa-snowflake" },
  { label: "Carbohydrate Profile", value: "0g (Pure Flower Essence)", icon: "fas fa-ban" },
  { label: "Distillation Method", value: "Flower Hydrosol", icon: "fas fa-industry" },
  { label: "Gamma-Linolenic Precursors", value: "Trace Presence", icon: "fas fa-leaf" }
]
  },
  {
    id: 50,
    sku: "LVS-GRA-50",
    name: "Traditional Grape Vinegar (Angoor Sirka)",
    brand: "CHEF SELECT PREMIUM",
    slug: "grape-vinegar",
    category: "Wellness",
    form: "Liquid",
    tags: ["digestion", "blood-purifier", "weight-loss"],
    unitType: "ml",
    mrpPerUnit: 0.90,
    discountPercent: 22,
    weightOptions: [500],
    defaultWeight: 500,
    stock: 30,
    inStock: true,
    rating: 4.7,
    ratingCount: 110,
    gallery: ["/images/grape-vinegar.jpg"],
   description: "Naturally fermented Vitis vinifera vinegar through traditional Orleans method, delivering comprehensive cardiovascular and digestive benefits through unique polyphenolic complexes. This artisanal vinegar provides natural anticoagulant effects through platelet aggregation inhibition while enhancing digestive enzyme activity and offering significant joint health support through uric acid modulation and anti-inflammatory actions.",
benefits: [
  "Natural Anticoagulant Through Platelet Aggregation Inhibition",
  "Enhances Digestive Enzyme Activity & Protein Digestion",
  "Improves Gut Microbiome Diversity & Intestinal Ecology",
  "Reduces Joint Inflammation & Uric Acid Crystallization",
  "Rich in Resveratrol & Anthocyanin Polyphenolic Complexes"
],
usage: [
  { title: "Cardiovascular Support Protocol", icon: "fas fa-heart", text: "Use as salad dressing base or consume 10ml diluted daily for circulatory health and viscosity optimization." },
  { title: "Digestive Enhancement Therapy", icon: "fas fa-stomach", text: "Take 15ml before protein-rich meals to enhance pepsin activity and protein assimilation." },
  { title: "Culinary & Therapeutic Application", icon: "fas fa-utensils", text: "Incorporate into marinades, dressings, and sauces for combined flavor and therapeutic benefits." }
],
nutritionDetails: [
  { label: "Polyphenolic Matrix", value: "Resveratrol Rich", icon: "fas fa-wine-bottle" },
  { label: "Acetic Acid Concentration", value: "5% (Therapeutic)", icon: "fas fa-tint" },
  { label: "Energy Content", value: "4 kcal (Minimal)", icon: "fas fa-bolt" },
  { label: "Fermentation Method", value: "Traditional Orleans", icon: "fas fa-industry" },
  { label: "Residual Sugar", value: "Trace (Complete Fermentation)", icon: "fas fa-weight" }
]
  },
  {
    id: 51,
    sku: "LVS-OLI-51",
    name: "Extra Virgin Olive Oil (Zaitoon Oil)",
    brand: "CHEF SELECT PREMIUM",
    slug: "olive-oil",
    category: "Medicinal Oils",
    form: "Liquid",
    tags: ["bone-health", "heart-protection", "massage"],
    unitType: "ml",
    mrpPerUnit: 5.20,
    discountPercent: 27,
    weightOptions: [250, 500],
    defaultWeight: 250,
    stock: 25,
    inStock: true,
    rating: 4.9,
    ratingCount: 420,
    gallery: ["/images/olive-oil.jpg"],
   description: "First cold-pressed Olea europaea fruit oil from early harvest olives, preserving complete oleocanthal and hydroxytyrosol phenolic complexes. This premium oleoresin provides potent anti-inflammatory effects through COX inhibition comparable to ibuprofen while supporting bone mineral density through enhanced calcium absorption and offering comprehensive cardiovascular protection through endothelial nitric oxide production.",
benefits: [
  "Potent Anti-Inflammatory Through COX Inhibition (Oleocanthal)",
  "Enhances Bone Mineral Density & Calcium Bioavailability",
  "Provides Comprehensive Cardiovascular Endothelial Protection",
  "Lowers LDL Oxidation & Atherosclerotic Plaque Formation",
  "Delivers Superior Full-Body Massage & Dermatological Benefits"
],
usage: [
  { title: "Orthopedic & Inflammatory Support", icon: "fas fa-bone", text: "Consume 10-15ml daily as traditional Sunnah medicine for bone strength and inflammatory modulation." },
  { title: "Cardiovascular Maintenance Protocol", icon: "fas fa-heart", text: "Use as primary cooking and salad oil for sustained cardiovascular protection and lipid management." },
  { title: "Dermatological & Massage Application", icon: "fas fa-hands", text: "Apply for infant and adult body massage for skin nourishment and musculoskeletal relaxation." }
],
nutritionDetails: [
  { label: "Active Phenol", value: "Oleocanthal Standardized", icon: "fas fa-pills" },
  { label: "Vitamin E Profile", value: "1.9mg α-Tocopherol", icon: "fas fa-capsules" },
  { label: "Omega-9 Concentration", value: "Oleic Acid Rich", icon: "fas fa-percentage" },
  { label: "Energy Density", value: "119 kcal (Monounsaturated)", icon: "fas fa-bolt" },
  { label: "Hydroxytyrosol Content", value: "Antioxidant Rich", icon: "fas fa-shield-alt" }
]
  },
  {
    id: 52,
    sku: "LVS-CLO-52",
    name: "Concentrated Clove Oil (Qaranfal Oil)",
    brand: "CHEF SELECT PREMIUM",
    slug: "clove-oil",
    category: "Medicinal Oils",
    form: "Liquid",
    tags: ["toothache", "pain-relief", "antiseptic"],
    unitType: "ml",
    mrpPerUnit: 8.33,
    discountPercent: 28,
    weightOptions: [30],
    defaultWeight: 30,
    stock: 40,
    inStock: true,
    rating: 4.8,
    ratingCount: 260,
    gallery: ["/images/clove-oil.jpg"],
   description: "Concentrated Syzygium aromaticum bud essential oil standardized for 85% eugenol content, delivering potent analgesic and antimicrobial benefits through multiple pharmacological pathways. This highly concentrated oleoresin provides immediate dental pain relief through transient receptor potential channel modulation while offering broad-spectrum antimicrobial activity against oral pathogens and topical analgesic effects for myofascial pain syndromes.",
benefits: [
  "Immediate Dental Analgesia Through TRP Channel Modulation",
  "Potent Broad-Spectrum Antimicrobial Against Oral Pathogens",
  "Provides Topical Analgesia for Myofascial Pain Syndromes",
  "Natural Insect Repellent & Environmental Disinfectant",
  "Rich in Eugenol & Acetyl Eugenol Therapeutic Complexes"
],
usage: [
  { title: "Dental Emergency Protocol", icon: "fas fa-tooth", text: "Apply 1-2 drops to cotton ball and place directly on affected tooth for immediate pain relief (avoid gums)." },
  { title: "Topical Analgesic Application", icon: "fas fa-hand-paper", text: "Dilute 1:10 with carrier oil and massage into sore muscles or joints for localized relief." },
  { title: "Oral Hygiene Support", icon: "fas fa-teeth", text: "Add 1 drop to toothpaste or mouthwash for enhanced antimicrobial action against oral biofilms." }
],
nutritionDetails: [
  { label: "Eugenol Concentration", value: "85%+ (Pharmaceutical Grade)", icon: "fas fa-vial" },
  { label: "Antimicrobial Potency", value: "Broad Spectrum", icon: "fas fa-shield-virus" },
  { label: "Energy Content", value: "Negligible (Essential Oil)", icon: "fas fa-bolt" },
  { label: "Vitamin Profile", value: "Trace Elements", icon: "fas fa-capsules" },
  { label: "Acetyl Eugenol", value: "Secondary Metabolite", icon: "fas fa-flask" }
]
  },
  {
    id: 53,
    sku: "LVS-EUC-53",
    name: "Eucalyptus Oil (Safeda Oil)",
    brand: "CHEF SELECT PREMIUM",
    slug: "eucalyptus-oil",
    category: "Medicinal Oils",
    form: "Liquid",
    tags: ["congestion", "cold-relief", "breathing"],
    unitType: "ml",
    mrpPerUnit: 10.00,
    discountPercent: 26,
    weightOptions: [30],
    defaultWeight: 30,
    stock: 35,
    inStock: true,
    rating: 4.7,
    ratingCount: 200,
    gallery: ["/images/eucalyptus-oil.jpg"],
   description: "100% pure Eucalyptus globulus leaf essential oil standardized for 80% cineole (eucalyptol) content, delivering comprehensive respiratory and antimicrobial benefits. This premium distillate provides potent mucolytic and expectorant actions through ciliary stimulation and mucus rheology modification while offering significant antimicrobial air purification and steam inhalation benefits for upper respiratory tract conditions.",
benefits: [
  "Potent Mucolytic & Expectorant Through Ciliary Stimulation",
  "Clears Nasopharyngeal Congestion & Sinus Obstruction",
  "Relieves Influenza Symptoms & Viral Respiratory Distress",
  "Provides Antimicrobial Air Purification & Environmental Sanitization",
  "High 1,8-Cineole Concentration for Therapeutic Efficacy"
],
usage: [
  { title: "Respiratory Steam Therapy", icon: "fas fa-hot-tub", text: "Add 5-10 drops to boiling water, inhale with towel tent for 10-15 minutes for sinus and bronchial clearance." },
  { title: "Environmental Purification", icon: "fas fa-wind", text: "Use in diffuser or humidifier for airborne pathogen reduction and respiratory environmental support." },
  { title: "Topical Respiratory Application", icon: "fas fa-lungs", text: "Dilute 1:5 with carrier oil and apply to chest and back for congestion relief (avoid face)." }
],
nutritionDetails: [
  { label: "Active Monoterpene", value: "Cineole 80%", icon: "fas fa-atom" },
  { label: "Additive Profile", value: "None (100% Pure)", icon: "fas fa-certificate" },
  { label: "Oil Classification", value: "Therapeutic Essential", icon: "fas fa-oil-can" },
  { label: "Lipid Nature", value: "Volatile Essential", icon: "fas fa-weight" },
  { label: "Distillation Source", value: "Leaf Essential", icon: "fas fa-leaf" }
]
  },
  {
    id: 54,
    sku: "LVS-HAI-54",
    name: "Kalonji & Onion Hair Oil",
    brand: "CHEF SELECT PREMIUM",
    slug: "hair-growth-oil",
    category: "Cosmetic Oils",
    form: "Liquid",
    tags: ["hair-fall", "regrowth", "scalp-health"],
    unitType: "ml",
    mrpPerUnit: 6.00,
    discountPercent: 20,
    weightOptions: [100],
    defaultWeight: 100,
    stock: 50,
    inStock: true,
    rating: 4.6,
    ratingCount: 330,
    gallery: ["/images/onion-hair-oil.jpg"],
   description: "Polyherbal infusion oil combining Allium cepa sulfur compounds with Nigella sativa thymoquinone through traditional slow-cooking method, delivering comprehensive trichological regenerative benefits. This specialized formulation provides potent hair follicular stimulation through enhanced scalp microcirculation while reducing hair shaft protein loss and modulating inflammatory pathways involved in alopecia and pattern hair loss.",
benefits: [
  "Potent Hair Follicular Stimulation Through Scalp Angiogenesis",
  "Reduces Hair Shaft Protein Loss & Structural Damage",
  "Promotes New Vellus-to-Terminal Hair Transition",
  "Treats Inflammatory Scalp Conditions & Seborrheic Dermatitis",
  "Rich in Sulfur Compounds & Thymoquinone Synergy"
],
usage: [
  { title: "Trichological Regeneration Protocol", icon: "fas fa-hands-helping", text: "Apply to scalp and massage for 10 minutes; leave for minimum 2 hours before washing for optimal absorption." },
  { title: "Scalp Health Maintenance", icon: "fas fa-user-md", text: "Use twice weekly as preventive therapy for dandruff control and follicular health maintenance." },
  { title: "Hair Structure Protection", icon: "fas fa-shield-alt", text: "Apply to hair lengths before chemical treatments or heat styling for protein protection." }
],
nutritionDetails: [
  { label: "Sulfur Compounds", value: "Alliin/Alliinase Complex", icon: "fas fa-biohazard" },
  { label: "Active Quinone", value: "Thymoquinone Present", icon: "fas fa-vial" },
  { label: "Vitamin Matrix", value: "E, B5, Biotin", icon: "fas fa-capsules" },
  { label: "Chemical Additives", value: "0% (Traditional)", icon: "fas fa-ban" },
  { label: "Herbal Infusion", value: "12-Herb Synergy", icon: "fas fa-leaf" }
]
  },
  {
    id: 55,
    sku: "LVS-MAK-55",
    name: "Special Nightshade Distillate (Arq-e-Mako)",
    brand: "CHEF SELECT PREMIUM",
    slug: "mako-water",
    category: "Distillates",
    form: "Liquid",
    tags: ["liver-swelling", "stomach", "inflammation"],
    unitType: "ml",
    mrpPerUnit: 0.30,
    discountPercent: 25,
    weightOptions: [800],
    defaultWeight: 800,
    stock: 20,
    inStock: true,
    rating: 4.8,
    ratingCount: 85,
    gallery: ["/images/mako-water.jpg"],
    description: "Hydro-distilled Solanum nigrum leaf essence through specialized copper alembic process, delivering potent hepatoprotective and anti-inflammatory benefits. This rare hydrosol provides significant reduction in hepatic inflammation and portal hypertension while offering soothing effects for gastrointestinal mucosal irritation and uterine inflammatory conditions through unique steroidal alkaloid complexes.",
benefits: [
  "Reduces Hepatic Inflammation & Portal Hypertension",
  "Soothes Gastrointestinal Mucosal Irritation & Gastritis",
  "Provides Uterine Anti-Inflammatory & Decongestant Effects",
  "Heals Internal Organ Inflammatory Conditions",
  "Relieves Visceral Pain & Inflammatory Heat Syndromes"
],
usage: [
  { title: "Hepatic Support Protocol", icon: "fas fa-filter", text: "Consume 125ml (1/2 cup) twice daily for inflammatory hepatic conditions and detoxification support." },
  { title: "Gastrointestinal Soothing Therapy", icon: "fas fa-stomach", text: "Take 60ml during episodes of gastric inflammation or mucosal irritation for rapid relief." },
  { title: "Gynecological Application", icon: "fas fa-female", text: "Use for uterine inflammatory conditions and pelvic congestion syndrome management." }
],
nutritionDetails: [
  { label: "Thermic Impact", value: "0 kcal (Cooling Hydrosol)", icon: "fas fa-snowflake" },
  { label: "Active Alkaloids", value: "Solanine Trace (Safe)", icon: "fas fa-exclamation-triangle" },
  { label: "Carbohydrate Profile", value: "0g (Pure Distillate)", icon: "fas fa-ban" },
  { label: "Lipid Content", value: "0g (Water Matrix)", icon: "fas fa-tint" },
  { label: "Processing Specificity", value: "Specialized Distillation", icon: "fas fa-industry" }
]
  },
  {
    id: 56,
    sku: "LVS-ANI-56",
    name: "Aniseed Distillate (Arq-e-Anisoon)",
    brand: "CHEF SELECT PREMIUM",
    slug: "aniseed-water",
    category: "Distillates",
    form: "Liquid",
    tags: ["respiratory", "digestion", "gas-relief"],
    unitType: "ml",
    mrpPerUnit: 0.26,
    discountPercent: 24,
    weightOptions: [800],
    defaultWeight: 800,
    stock: 30,
    inStock: true,
    rating: 4.5,
    ratingCount: 60,
    gallery: ["/images/aniseed-water.jpg"],
   description: "Hydro-distilled Pimpinella anisum seed essence delivering comprehensive respiratory and gastrointestinal benefits through anethole and estragole complexes. This aromatic hydrosol provides potent expectorant and bronchodilatory effects while offering significant carminative and antispasmodic actions for intestinal hypermotility and functional gastrointestinal disorders through smooth muscle relaxation.",
benefits: [
  "Potent Expectorant & Bronchodilatory Respiratory Support",
  "Relieves Chronic Gas & Intestinal Fermentation Disorders",
  "Reduces Abdominal Bloating & Distension",
  "Calms Intestinal Spasms & Hyperperistaltic Conditions",
  "Enhances Vocal Cord Lubrication & Phonatory Function"
],
usage: [
  { title: "Respiratory Clearance Protocol", icon: "fas fa-microphone-alt", text: "Gargle or sip 30ml for throat clearing and vocal cord lubrication before speaking engagements." },
  { title: "Gastrointestinal Spasm Management", icon: "fas fa-stomach", text: "Take 60ml during episodes of intestinal cramping or functional bowel discomfort." },
  { title: "Digestive Support Application", icon: "fas fa-utensils", text: "Consume 30ml after meals for enhanced digestion and reduced postprandial gas formation." }
],
nutritionDetails: [
  { label: "Active Phenylpropanoid", value: "Anethole Complex", icon: "fas fa-atom" },
  { label: "Thermic Impact", value: "0 kcal (Neutral Hydrosol)", icon: "fas fa-temperature-low" },
  { label: "Lipid Content", value: "0g (Essential Water)", icon: "fas fa-tint" },
  { label: "Carbohydrate Profile", value: "0g (Distilled Essence)", icon: "fas fa-ban" },
  { label: "Estragole Presence", value: "Trace Components", icon: "fas fa-leaf" }
]
  },
  {
    id: 57,
    sku: "LVS-COR-57",
    name: "Coriander Distillate (Arq-e-Kishneez)",
    brand: "CHEF SELECT PREMIUM",
    slug: "coriander-water",
    category: "Distillates",
    form: "Liquid",
    tags: ["brain-cooling", "acidity", "headache"],
    unitType: "ml",
    mrpPerUnit: 0.25,
    discountPercent: 25,
    weightOptions: [800],
    defaultWeight: 800,
    stock: 25,
    inStock: true,
    rating: 4.6,
    ratingCount: 55,
    gallery: ["/images/coriander-water.jpg"],
    description: "Hydro-distilled Coriandrum sativum seed essence through traditional copper alembics, delivering comprehensive thermoregulatory and gastrointestinal benefits. This specialized hydrosol provides potent cerebral cooling effects through hypothalamic temperature regulation while offering significant gastric acid neutralization and headache relief through vasomotor stabilization and anti-inflammatory actions.",
benefits: [
  "Potent Cerebral Cooling & Hypothalamic Temperature Regulation",
  "Neutralizes Gastric Hyperacidity & Reflux Symptoms",
  "Relieves Heat-Induced Cephalalgia & Migraine Precursors",
  "Prevents Dehydration & Electrolyte Imbalance in Heat Stress",
  "Reduces Cardiac Palpitations & Sympathetic Overactivity"
],
usage: [
  { title: "Thermoregulation Protocol", icon: "fas fa-brain", text: "Consume 60ml during heat exposure or mental fatigue for immediate cerebral cooling effect." },
  { title: "Gastric Acid Management", icon: "fas fa-fire-extinguisher", text: "Sip 30ml to neutralize gastric burning sensations and reduce reflux episodes." },
  { title: "Headache Relief Therapy", icon: "fas fa-head-side-virus", text: "Take at onset of heat-induced headaches for vasomotor stabilization and pain relief." }
],
nutritionDetails: [
  { label: "Active Monoterpene", value: "Linalool Present", icon: "fas fa-atom" },
  { label: "Thermic Impact", value: "0 kcal (Cooling Agent)", icon: "fas fa-snowflake" },
  { label: "Lipid Content", value: "0g (Pure Hydrosol)", icon: "fas fa-tint" },
  { label: "Carbohydrate Profile", value: "0g (Seed Essence)", icon: "fas fa-ban" },
  { label: "Electrolyte Balance", value: "Natural Regulation", icon: "fas fa-balance-scale" }
]
  },
  {
    id: 58,
    sku: "LVS-MEH-58",
    name: "Special Mixed Arq (Arq-e-Mehazal)",
    brand: "CHEF SELECT PREMIUM",
    slug: "weight-loss-water",
    category: "Distillates",
    form: "Liquid",
    tags: ["weight-loss", "fat-burner", "metabolism"],
    unitType: "ml",
    mrpPerUnit: 0.56,
    discountPercent: 22,
    weightOptions: [800],
    defaultWeight: 800,
    stock: 40,
    inStock: true,
    rating: 4.5,
    ratingCount: 210,
    gallery: ["/images/mehazal-water.jpg"],
   description: "Polyherbal hydro-distillate combining Trachyspermum ammi, Cuminum cyminum, and Foeniculum vulgare through expert formulation, delivering targeted metabolic and weight management benefits. This specialized hydrosol provides potent lipolytic and thermogenic effects through mitochondrial uncoupling while modulating appetite through satiety hormone enhancement and reducing stubborn adipose tissue through enhanced fatty acid oxidation.",
benefits: [
  "Targeted Lipolytic & Thermogenic Through Mitochondrial Uncoupling",
  "Modulates Appetite Through Satiety Hormone Enhancement",
  "Reduces Stubborn Visceral & Subcutaneous Adipose Tissue",
  "Boosts Basal Metabolic Rate & Energy Expenditure",
  "Controls Compulsive Eating & Emotional Food Cravings"
],
usage: [
  { title: "Weight Management Protocol", icon: "fas fa-weight", text: "Consume 125ml (1/2 cup) twice daily, 30 minutes before main meals for optimal appetite control." },
  { title: "Metabolic Activation Therapy", icon: "fas fa-fire", text: "Take 60ml first thing each morning to stimulate daily metabolic rate and fat oxidation." },
  { title: "Detoxification Support", icon: "fas fa-recycle", text: "Use consistently as part of comprehensive detox program to enhance toxin elimination pathways." }
],
nutritionDetails: [
  { label: "Herbal Synergy", value: "Ajwain/Cumin/Fennel", icon: "fas fa-leaf" },
  { label: "Thermic Impact", value: "0 kcal (Metabolic Activator)", icon: "fas fa-running" },
  { label: "Potency Profile", value: "High Concentration", icon: "fas fa-chart-line" },
  { label: "Carbohydrate Profile", value: "0g (Pure Formulation)", icon: "fas fa-ban" },
  { label: "Formulation Specificity", value: "Expert Polyherbal", icon: "fas fa-user-md" }
]
  },
  {
    id: 59,
    sku: "LVS-JAW-59",
    name: "Camel Thorn Distillate (Arq-e-Jawasa)",
    brand: "CHEF SELECT PREMIUM",
    slug: "jawasa-water",
    category: "Distillates",
    form: "Liquid",
    tags: ["skin-allergy", "blood-purifier", "heat-rash"],
    unitType: "ml",
    mrpPerUnit: 0.35,
    discountPercent: 28,
    weightOptions: [800],
    defaultWeight: 800,
    stock: 15,
    inStock: true,
    rating: 4.8,
    ratingCount: 35,
    gallery: ["/images/jawasa-water.jpg"],
   description: "Hydro-distilled Alhagi maurorum stem essence through traditional desert herb processing, delivering comprehensive dermatological and hematological benefits. This rare hydrosol provides potent blood purification through hepatic detoxification enhancement while offering significant relief from chronic urticaria, eczema, and heat-induced dermatological conditions through unique flavonoid and alkaloid complexes.",
benefits: [
  "Comprehensive Hematological Purification & Detoxification",
  "Cures Chronic Urticaria, Eczema & Autoimmune Dermatoses",
  "Treats Prickly Heat & Millaria Rubra Effectively",
  "Heals Pruritic Conditions & Inflammatory Skin Boils",
  "Reduces Systemic Toxin Load & Environmental Burden"
],
usage: [
  { title: "Dermatological Management Protocol", icon: "fas fa-allergies", text: "Consume 60ml daily during flare-ups of chronic skin allergies and inflammatory dermatoses." },
  { title: "Blood Purification Therapy", icon: "fas fa-tint", text: "Take 125ml each morning for 40 days as comprehensive systemic detoxification protocol." },
  { title: "Heat Stress Prevention", icon: "fas fa-sun", text: "Use during summer months or heat exposure to prevent heat rash and dermatological reactions." }
],
nutritionDetails: [
  { label: "Alkaloid Complex", value: "Alhagin Presence", icon: "fas fa-flask" },
  { label: "Thermic Impact", value: "0 kcal (Cooling Desert Herb)", icon: "fas fa-temperature-low" },
  { label: "Lipid Content", value: "0g (Pure Hydrosol)", icon: "fas fa-tint" },
  { label: "Carbohydrate Profile", value: "0g (Stem Essence)", icon: "fas fa-ban" },
  { label: "Rarity Classification", value: "Desert Medicinal", icon: "fas fa-mountain" }
]
  },
  {
    id: 60,
    sku: "LVS-MET-60",
    name: "Fenugreek Distillate (Arq-e-Methi)",
    brand: "CHEF SELECT PREMIUM",
    slug: "fenugreek-water",
    category: "Distillates",
    form: "Liquid",
    tags: ["diabetes-support", "digestion", "joint-pain"],
    unitType: "ml",
    mrpPerUnit: 0.29,
    discountPercent: 26,
    weightOptions: [800],
    defaultWeight: 800,
    stock: 35,
    inStock: true,
    rating: 4.6,
    ratingCount: 125,
    gallery: ["/images/fenugreek-water.jpg"],
    description: "Hydro-distilled Trigonella foenum-graecum seed essence delivering comprehensive metabolic and lactational benefits through unique saponin and diosgenin complexes. This specialized hydrosol provides significant glycemic control through insulin sensitization and glucose disposal enhancement while offering potent galactagogue effects through prolactin stimulation and mammary tissue development support.",
benefits: [
  "Significant Glycemic Control Through Insulin Sensitization",
  "Potent Digestive Stimulant & Enzyme Secretion Enhancement",
  "Relieves Minor Inflammatory Joint Pain & Stiffness",
  "Increases Lactational Volume & Milk Nutrient Density",
  "Supports Lipid Metabolism & Cholesterol Homeostasis"
],
usage: [
  { title: "Metabolic Support Protocol", icon: "fas fa-chart-line", text: "Consume 60ml (1/4 cup) twice daily for sustained glycemic control and metabolic optimization." },
  { title: "Lactation Enhancement Therapy", icon: "fas fa-female", text: "Take 30ml three times daily to support natural milk production and mammary gland function." },
  { title: "Digestive Support Application", icon: "fas fa-stomach", text: "Use as digestive tonic before meals for enhanced enzyme secretion and nutrient assimilation." }
],
nutritionDetails: [
  { label: "Soluble Fiber Content", value: "Mucilage Trace", icon: "fas fa-seedling" },
  { label: "Thermic Impact", value: "0 kcal (Metabolic Modulator)", icon: "fas fa-cogs" },
  { label: "Carbohydrate Profile", value: "0g (Seed Essence)", icon: "fas fa-ban" },
  { label: "Lipid Content", value: "0g (Pure Hydrosol)", icon: "fas fa-tint" },
  { label: "Diosgenin Presence", value: "Phytoestrogen Precursor", icon: "fas fa-atom" }
]
  }
];