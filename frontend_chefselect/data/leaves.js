export const LEAVES_ARRAY = [
  {
    id: 81,
    sku: "LVS-NEE-81",
    name: "Dried Neem Leaves (Barg-e-Neem)",
    brand: "CHEF SELECT PREMIUM",
    slug: "neem-leaves",
    category: "Medicinal Leaves",
    form: "Dried Leaves",
    tags: ["skin-detox", "blood-purifier", "antiseptic"],
    unitType: "g",
    mrpPerUnit: 4.00, // 200 / 50g
    discountPercent: 25,
    weightOptions: [50],
    defaultWeight: 50,
    stock: 100,
    inStock: true,
    rating: 4.9,
    ratingCount: 520,
    gallery: [
      "/images/neem-leaves.jpg",
      "/images/neem-leaves-texture.jpg",
      "/images/neem-leaves-dried.jpg"
    ],
    description: "Shade-dried premium organic Azadirachta indica leaves, revered as 'Sarva Roga Nivarini'—the universal village pharmacy in Ayurveda. These potent leaves function as a comprehensive hematological purifier and systemic antiseptic, effectively treating chronic dermatological conditions including recalcitrant acne, neurodermatitis, and psoriatic lesions while serving as a hepatobiliary detoxifier and natural insecticidal agent.",
benefits: [
  "Comprehensive Hematological Purification & Systemic Detox",
  "Targeted Treatment for Acne Vulgaris & Psoriatic Lesions",
  "Potent Broad-Spectrum Antibacterial & Antifungal Action",
  "Enhances Periodontal Health & Oral Mucosal Integrity",
  "Natural Insecticidal & Nematocidal Vector Control"
],
usage: [
  { title: "Dermatological Hydrotherapy", icon: "fas fa-bath", text: "Decoct 50g leaves in 2L water for 20 minutes; add to bathwater for systemic skin detoxification and pruritus relief." },
  { title: "Hepatobiliary Tonic", icon: "fas fa-liver", text: "Steep 7 leaves in hot water overnight; consume strained infusion each morning on empty stomach for liver purification." },
  { title: "Topical Antiseptic Paste", icon: "fas fa-bacteria", text: "Grind fresh leaves with turmeric; apply as poultice on infected wounds, fungal infections, or inflammatory skin conditions." }
],
nutritionDetails: [
  { label: "Active Phytochemical", value: "Azadirachtin 0.3%", icon: "fas fa-microscope" },
  { label: "Protein Matrix", value: "7.1% (Complete Amino)", icon: "fas fa-dna" },
  { label: "Mineral Ash", value: "13% (Therapeutic Grade)", icon: "fas fa-flask" },
  { label: "Dietary Fiber", value: "High (Prebiotic)", icon: "fas fa-seedling" },
  { label: "Flavonoid Complex", value: "Quercetin-Rich", icon: "fas fa-atom" }
]
  },
  {
    id: 82,
    sku: "LVS-SEN-82",
    name: "Senna Leaves (Barg-e-Sana/Sana Makki)",
    brand: "CHEF SELECT PREMIUM",
    slug: "senna-leaves",
    category: "Medicinal Leaves",
    form: "Dried Leaves",
    tags: ["constipation", "detox", "weight-loss"],
    unitType: "g",
    mrpPerUnit: 3.60, // 180 / 50g
    discountPercent: 33,
    weightOptions: [50],
    defaultWeight: 50,
    stock: 80,
    inStock: true,
    rating: 4.8,
    ratingCount: 610,
    gallery: ["/images/senna-leaves.jpg"],
   description: "Premium Meccan-origin Senna alexandrina leaves, standardized for maximum sennoside content, functioning as a potent cathartic and colonic evacuant. This therapeutic-grade botanical facilitates comprehensive intestinal detoxification through stimulation of Auerbach's plexus while supporting weight management through elimination of fecal bulk and toxic metabolites from the colonic lumen.",
benefits: [
  "Potent Anthraquinone-Based Cathartic Action",
  "Complete Colonic Evacuation & Detoxification",
  "Supports Bariatric Weight Management Protocols",
  "Relieves Severe Abdominal Distension & Tenesmus",
  "Natural Anti-helminthic for Intestinal Parasitosis"
],
usage: [
  { title: "Therapeutic Bowel Evacuation", icon: "fas fa-poop", text: "Infuse 5g leaves in 250ml hot water for 10 minutes; consume at bedtime for predictable morning evacuation." },
  { title: "Pre-Procedural Colon Prep", icon: "fas fa-procedures", text: "Use as natural alternative for colonoscopy preparation under medical supervision (48-hour protocol)." },
  { title: "Cyclical Detoxification", icon: "fas fa-recycle", text: "Incorporate into weekly detox ritual with ample hydration to prevent electrolyte imbalance." }
],
nutritionDetails: [
  { label: "Active Glycosides", value: "Sennosides A+B 3.5%", icon: "fas fa-vial" },
  { label: "Mucilaginous Fiber", value: "10% (Demulcent)", icon: "fas fa-droplet" },
  { label: "Thermic Value", value: "0 kcal (Non-Caloric)", icon: "fas fa-bolt" },
  { label: "Lipid Content", value: "0g (Fat-Free)", icon: "fas fa-oil-can" },
  { label: "Electrolyte Profile", value: "Potassium-Rich", icon: "fas fa-atom" }
]
  },
  {
    id: 83,
    sku: "LVS-MOR-83",
    name: "Dried Moringa Leaves (Sohanjana)",
    brand: "CHEF SELECT PREMIUM",
    slug: "moringa-leaves",
    category: "Medicinal Leaves",
    form: "Dried Leaves",
    tags: ["multivitamin", "energy", "joint-pain"],
    unitType: "g",
    mrpPerUnit: 7.00, // 350 / 50g
    discountPercent: 28,
    weightOptions: [50],
    defaultWeight: 50,
    stock: 50,
    inStock: true,
    rating: 4.9,
    ratingCount: 340,
    gallery: ["/images/moringa-leaves.jpg"],
   description: "Shade-dried Moringa oleifera leaves, recognized as the planet's most nutrient-dense superfood with ORAC value exceeding 157,000. This phytochemical powerhouse delivers comprehensive micronutrient supplementation, enhances mitochondrial biogenesis for sustained energy, and provides exceptional osteogenic support through bioavailable calcium-magnesium matrix while modulating glycemic and lipidemic parameters.",
benefits: [
  "Complete Phytonutrient Matrix & Micronutrient Synergy",
  "Enhances Mitochondrial ATP Production & Bioenergetics",
  "Superior Osteogenic Support with Bioavailable Minerals",
  "Potent Antioxidant Network for Cellular Anti-Aging",
  "Promotes Lactational Galactagogue & Mammary Health"
],
usage: [
  { title: "Nutrient-Dense Supplementation", icon: "fas fa-capsules", text: "Add 10g powdered leaves to morning smoothies, soups, or porridge for daily micronutrient boost." },
  { title: "Performance Nutrition", icon: "fas fa-running", text: "Consume 15g infusion pre-workout for sustained energy without caffeine-induced tachycardia." },
  { title: "Geriatric & Convalescent Support", icon: "fas fa-wheelchair", text: "Administer 5g twice daily in warm milk to restore nutritional status post-illness or surgery." }
],
nutritionDetails: [
  { label: "Complete Protein", value: "25g/100g (9 Essential AA)", icon: "fas fa-dna" },
  { label: "Bioavailable Calcium", value: "4x Bovine Milk", icon: "fas fa-bone" },
  { label: "Heme-Iron Equivalence", value: "3x Spinach Bioavailability", icon: "fas fa-tint" },
  { label: "Vitamin C Concentration", value: "7x Citrus Ascorbate", icon: "fas fa-lemon" },
  { label: "Vitamin A", value: "10x Carrot Beta-Carotene", icon: "fas fa-carrot" }
]
  },
  {
    id: 84,
    sku: "LVS-ROS-84",
    name: "Rosemary Leaves (Iklil-ul-Jabal)",
    brand: "CHEF SELECT PREMIUM",
    slug: "rosemary-leaves",
    category: "Medicinal Leaves",
    form: "Dried Leaves",
    tags: ["hair-growth", "memory", "digestion"],
    unitType: "g",
    mrpPerUnit: 8.00,
    discountPercent: 25,
    weightOptions: [50],
    defaultWeight: 50,
    stock: 40,
    inStock: true,
    rating: 4.7,
    ratingCount: 125,
    gallery: ["/images/rosemary-leaves.jpg"],
   description: "Culinary-medicinal grade Rosmarinus officinalis leaves, rich in carnosic acid and rosmarinic acid phytocomplexes. This nootropic botanical enhances cerebral perfusion and cognitive processing speed while stimulating anagen phase follicular growth through vasodilation of scalp microcirculation, concurrently providing potent digestive carminative and respiratory bronchodilatory actions.",
benefits: [
  "Stimulates Anagen Phase Follicular Regeneration",
  "Enhances Cerebral Perfusion & Cognitive Processing",
  "Potent Digestive Carminative & Prokinetic Agent",
  "Bronchodilatory Support for Reactive Airways",
  "High-ORAC Antioxidant Neuroprotection"
],
usage: [
  { title: "Trichological Therapy", icon: "fas fa-user-md", text: "Prepare concentrated decoction (50g/L); apply as scalp soak for 20 minutes thrice weekly to stimulate hair regrowth." },
  { title: "Nootropic Infusion", icon: "fas fa-brain", text: "Steep 7 leaves in hot water with lemon; consume during intensive mental tasks for enhanced concentration." },
  { title: "Respiratory Support", icon: "fas fa-lungs", text: "Inhale steam infusion for 10 minutes to relieve bronchospasm and clear respiratory congestion." }
],
nutritionDetails: [
  { label: "Active Diterpene", value: "Carnosic Acid 2.8%", icon: "fas fa-atom" },
  { label: "Antioxidant Phenols", value: "Rosmarinic Acid Complex", icon: "fas fa-shield-alt" },
  { label: "Elemental Calcium", value: "30mg (Neuromuscular)", icon: "fas fa-bone" },
  { label: "Heme Iron", value: "1.5mg (Oxygen Transport)", icon: "fas fa-tint" },
  { label: "Volatile Oils", value: "1,8-Cineole Rich", icon: "fas fa-oil-can" }
]
  },
  {
    id: 85,
    sku: "LVS-TUL-85",
    name: "Basil Leaves (Barg-e-Tulsi)",
    brand: "CHEF SELECT PREMIUM",
    slug: "tulsi-leaves",
    category: "Medicinal Leaves",
    form: "Dried Leaves",
    tags: ["cough", "immunity", "stress-relief"],
    unitType: "g",
    mrpPerUnit: 5.60,
    discountPercent: 28,
    weightOptions: [50],
    defaultWeight: 50,
    stock: 60,
    inStock: true,
    rating: 4.8,
    ratingCount: 215,
    gallery: ["/images/tulsi-leaves.jpg"],
   description: "Sacred Ocimum sanctum leaves, the premier adaptogenic 'Elixir of Life' in Ayurveda, modulating hypothalamic-pituitary-adrenal axis function. This immunomodulatory botanical provides comprehensive respiratory mucosal protection, enhances stress resilience through cortisol modulation, and delivers potent cardioprotective effects via eugenol-mediated vasodilation and lipid peroxidation inhibition.",
benefits: [
  "Comprehensive Immunomodulatory & Adaptogenic Action",
  "Potent Respiratory Mucosal Barrier Enhancement",
  "Modulates HPA Axis for Stress Resilience",
  "Cardioprotective Vasodilation & Anti-lipoperoxidation",
  "Accelerates Smoking Cessation & Pulmonary Detox"
],
usage: [
  { title: "Immunological Fortification", icon: "fas fa-shield-alt", text: "Chew 3 fresh leaves daily each morning or consume 5g infusion during seasonal transitions for immune priming." },
  { title: "Respiratory Prophylaxis", icon: "fas fa-lungs", text: "Prepare kadha with ginger, black pepper, and honey; consume twice daily during upper respiratory infection seasons." },
  { title: "Neuroendocrine Balance", icon: "fas fa-brain", text: "Steep 7 leaves in warm milk with saffron; consume at bedtime for cortisol regulation and restorative sleep." }
],
nutritionDetails: [
  { label: "Vitamin K1", value: "High (Coagulation Factor)", icon: "fas fa-tint" },
  { label: "Active Phenol", value: "Eugenol 0.7%", icon: "fas fa-atom" },
  { label: "Elemental Iron", value: "15% RDA (Bioavailable)", icon: "fas fa-dot-circle" },
  { label: "Ascorbic Acid", value: "High (Immunological)", icon: "fas fa-lemon" },
  { label: "Zinc", value: "Trace (Thymic Support)", icon: "fas fa-atom" }
]
  },
  {
    id: 86,
    sku: "LVS-STE-86",
    name: "Stevia Leaves (Meethi Patti)",
    brand: "CHEF SELECT PREMIUM",
    slug: "stevia-leaves",
    category: "Medicinal Leaves",
    form: "Dried Leaves",
    tags: ["sugar-free", "diabetes", "weight-loss"],
    unitType: "g",
    mrpPerUnit: 11.00,
    discountPercent: 27,
    weightOptions: [50],
    defaultWeight: 50,
    stock: 30,
    inStock: true,
    rating: 4.6,
    ratingCount: 180,
    gallery: ["/images/stevia-leaves.jpg"],
    description: "Premium Stevia rebaudiana leaves, containing 11 potent steviol glycosides with zero glycemic impact. This natural high-intensity sweetener provides 200-300 times the sweetness of sucrose without caloric burden, making it ideal for metabolic syndrome management, dental caries prevention, and ketogenic dietary protocols while supporting pancreatic beta-cell function.",
benefits: [
  "Zero-Glycemic Natural Sweetener (GI=0)",
  "Ideal for Metabolic Syndrome & Diabetic Management",
  "Non-Cariogenic Oral Microbiome Support",
  "Weight Management Through Caloric Reduction",
  "Pancreatic Beta-Cell Function Preservation"
],
usage: [
  { title: "Diabetic Sweetening Protocol", icon: "fas fa-file-medical-alt", text: "Use 2-3 leaves equivalent to 1 tsp sugar in beverages and cooking without affecting blood glucose parameters." },
  { title: "Culinary Applications", icon: "fas fa-utensils", text: "Powder dried leaves (1:30 sugar ratio) for baking, desserts, and preserves while maintaining thermal stability." },
  { title: "Oral Health Maintenance", icon: "fas fa-tooth", text: "Chew fresh leaf after meals as natural sweet antibacterial mouth freshener that inhibits Streptococcus mutans." }
],
nutritionDetails: [
  { label: "Active Glycosides", value: "Stevioside 10%", icon: "fas fa-atom" },
  { label: "Glycemic Index", value: "0 (Neutral)", icon: "fas fa-chart-line" },
  { label: "Caloric Density", value: "0 kcal/g", icon: "fas fa-bolt" },
  { label: "Carbohydrate Content", value: "0g Net", icon: "fas fa-bread-slice" },
  { label: "Antioxidant Capacity", value: "Moderate ORAC", icon: "fas fa-shield-alt" }
]
  },
  {
    id: 87,
    sku: "LVS-HEN-87",
    name: "Dried Henna Leaves (Barg-e-Hina/Mehndi)",
    brand: "CHEF SELECT PREMIUM",
    slug: "henna-leaves",
    category: "Medicinal Leaves",
    form: "Dried Leaves",
    tags: ["hair-dye", "cooling", "foot-health"],
    unitType: "g",
    mrpPerUnit: 5.00,
    discountPercent: 28,
    weightOptions: [50],
    defaultWeight: 50,
    stock: 90,
    inStock: true,
    rating: 4.8,
    ratingCount: 410,
    gallery: ["/images/henna-leaves.jpg"],
    description: "Sojat-origin Lawsonia inermis leaves, containing 2% lawsone naphthoquinone pigment for natural keratin binding. This dual-purpose cosmetic-therapeutic botanical provides natural hair coloration through covalent bonding with keratin while delivering potent cooling antipruritic effects for cranial hyperthermia and plantar burning syndrome through vasoconstrictive and antipyretic actions.",
benefits: [
  "Natural Keratin-Binding Hair Coloration",
  "Potent Cranial & Plantar Cooling Antipruritic",
  "Deep Hair Shaft Conditioning & Strengthening",
  "Scalp Antiseptic for Seborrheic Dermatitis",
  "Therapeutic Relief for Burning Feet Syndrome"
],
usage: [
  { title: "Natural Hair Coloration", icon: "fas fa-female", text: "Mix 100g powder with acidic medium (lemon/tea); apply for 2-4 hours for permanent color deposition on keratin." },
  { title: "Cranial Cooling Therapy", icon: "fas fa-head-side-virus", text: "Apply fresh paste to scalp for 30 minutes to relieve tension headaches and cranial hyperthermia." },
  { title: "Podiatric Application", icon: "fas fa-shoe-prints", text: "Prepare foot soak with decoction to treat burning plantar sensations and hyperhidrosis." }
],
nutritionDetails: [
  { label: "Naphthoquinone Pigment", value: "Lawsone 2%", icon: "fas fa-palette" },
  { label: "Tannin Content", value: "High (Astringent)", icon: "fas fa-leaf" },
  { label: "Mucilaginous Compounds", value: "Demulcent Action", icon: "fas fa-droplet" },
  { label: "Dietary Fiber", value: "High (Structural)", icon: "fas fa-seedling" },
  { label: "Trace Minerals", value: "Copper, Zinc", icon: "fas fa-atom" }
]
  },
  {
    id: 88,
    sku: "LVS-MIN-88",
    name: "Dried Mint Leaves (Pudina)",
    brand: "CHEF SELECT PREMIUM",
    slug: "mint-leaves",
    category: "Medicinal Leaves",
    form: "Dried Leaves",
    tags: ["digestion", "nausea", "gastric"],
    unitType: "g",
    mrpPerUnit: 4.00,
    discountPercent: 30,
    weightOptions: [50],
    defaultWeight: 50,
    stock: 120,
    inStock: true,
    rating: 4.9,
    ratingCount: 650,
    gallery: ["/images/mint-leaves.jpg"],
   description: "Shade-dried Mentha spp. leaves with 40% retained menthol content, functioning as a potent gastrointestinal prokinetic and antiemetic. This versatile botanical provides immediate relief from functional dyspepsia, gastroesophageal reflux, and motion sickness through cholinergic modulation while serving as a natural respiratory mucolytic and topical analgesic for myofascial pain.",
benefits: [
  "Potent Gastrointestinal Prokinetic & Antiemetic",
  "Immediate Relief from Functional Dyspepsia",
  "Natural Respiratory Mucolytic & Expectorant",
  "Topical Analgesic for Myofascial Pain Syndromes",
  "Hepato-Biliary Choleretic & Digestive Stimulant"
],
usage: [
  { title: "Digestive Rescue Protocol", icon: "fas fa-stomach", text: "Chew 2-3 leaves immediately after meals or steep 5g in hot water for postprandial dyspepsia relief." },
  { title: "Antiemetic Application", icon: "fas fa-head-side-virus", text: "Inhale crushed leaves or consume weak infusion 30 minutes before travel for motion sickness prevention." },
  { title: "Respiratory Support", icon: "fas fa-lungs", text: "Add to steam inhalation or prepare strong decoction for gargling during upper respiratory infections." }
],
nutritionDetails: [
  { label: "Active Monoterpene", value: "Menthol 40%", icon: "fas fa-snowflake" },
  { label: "Elemental Iron", value: "28% RDA (Non-Heme)", icon: "fas fa-dot-circle" },
  { label: "Vitamin A Precursors", value: "High Beta-Carotene", icon: "fas fa-carrot" },
  { label: "Dietary Fiber", value: "8g/100g (Soluble)", icon: "fas fa-seedling" },
  { label: "Potassium", value: "569mg/100g", icon: "fas fa-atom" }
]
  },
  {
    id: 89,
    sku: "LVS-BRA-89",
    name: "Brahmi Leaves (Thal Kuri/Gotu Kola)",
    brand: "CHEF SELECT PREMIUM",
    slug: "brahmi-leaves",
    category: "Medicinal Leaves",
    form: "Dried Leaves",
    tags: ["brain-power", "memory", "anxiety"],
    unitType: "g",
    mrpPerUnit: 9.60,
    discountPercent: 27,
    weightOptions: [50],
    defaultWeight: 50,
    stock: 25,
    inStock: true,
    rating: 4.7,
    ratingCount: 85,
    gallery: ["/images/brahmi-leaves.jpg"],
    description: "Centella asiatica (Brahmi) leaves, standardized for 20% bacosides, functioning as a premier nootropic and neuroregenerative botanical. This cognitive enhancer potentiates hippocampal neurogenesis, enhances synaptic plasticity, and modulates GABAergic transmission for anxiety reduction while stimulating angiogenic factors for scalp follicular revitalization and peripheral nerve regeneration.",
benefits: [
  "Potent Nootropic & Hippocampal Neurogenesis Stimulant",
  "Modulates GABAergic Transmission for Anxiety Reduction",
  "Enhances Synaptic Plasticity & Information Processing",
  "Stimulates Scalp Angiogenesis for Trichological Revitalization",
  "Peripheral Nerve Regeneration & Myelin Support"
],
usage: [
  { title: "Cognitive Enhancement Protocol", icon: "fas fa-brain", text: "Consume 3g powder with warm milk and honey each morning for 90 days for measurable cognitive improvement." },
  { title: "Anxiety & Stress Management", icon: "fas fa-brain", text: "Take 5g infusion twice daily during high-stress periods for GABAergic modulation and cortisol reduction." },
  { title: "Trichological Therapy", icon: "fas fa-female", text: "Prepare oil infusion with coconut base; apply daily for 3 months to stimulate dormant hair follicles." }
],
nutritionDetails: [
  { label: "Active Triterpenoids", value: "Bacosides 20%", icon: "fas fa-atom" },
  { label: "Neuro-Alkaloid", value: "Brahmin", icon: "fas fa-atom" },
  { label: "Trace Minerals", value: "Selenium, Magnesium", icon: "fas fa-atom" },
  { label: "Flavonoid Matrix", value: "High Quercetin", icon: "fas fa-leaf" },
  { label: "Antioxidant Capacity", value: "ORAC 50,000", icon: "fas fa-shield-alt" }
]
  },
  {
    id: 90,
    sku: "LVS-BER-90",
    name: "Dried Berry Leaves (Barg-e-Beri/Sidr)",
    brand: "CHEF SELECT PREMIUM",
    slug: "berry-leaves",
    category: "Medicinal Leaves",
    form: "Dried Leaves",
    tags: ["hair-wash", "skin-healing", "spiritual"],
    unitType: "g",
    mrpPerUnit: 4.40,
    discountPercent: 27,
    weightOptions: [50],
    defaultWeight: 50,
    stock: 70,
    inStock: true,
    rating: 4.8,
    ratingCount: 220,
    gallery: ["/images/berry-leaves.jpg"],
    description: "Wildcrafted Ziziphus spina-christi (Sidr) leaves, containing 5% natural saponin foaming agents with potent dermatological and trichological applications. This traditional cleansing botanical provides gentle yet effective hair and skin purification without synthetic surfactants, while delivering antimicrobial, anti-inflammatory, and wound-healing benefits through its unique phytochemical matrix.",
benefits: [
  "Natural Saponin-Based Cleansing & Foaming Action",
  "Effective Treatment for Seborrheic Dermatitis & Pityriasis",
  "Accelerates Cutaneous Wound Healing & Epithelialization",
  "Traditional Soap Alternative for Atopic Dermatitis",
  "Potent Antimicrobial & Anti-inflammatory Properties"
],
usage: [
  { title: "Traditional Hair Cleansing", icon: "fas fa-shower", text: "Soak 50g leaves in 1L warm water for 2 hours; whisk to create foam and use as shampoo for scalp health." },
  { title: "Dermatological Wash", icon: "fas fa-user-md", text: "Prepare decoction; use as compress or wash for infected wounds, acne, or inflammatory skin conditions." },
  { title: "Pediatric Safe Cleansing", icon: "fas fa-baby", text: "Use weak infusion for sensitive infant skin or cradle cap treatment without chemical irritants." }
],
nutritionDetails: [
  { label: "Foaming Saponins", value: "5% Natural Surfactant", icon: "fas fa-soap" },
  { label: "Tannin Content", value: "High (Astringent)", icon: "fas fa-leaf" },
  { label: "Antimicrobial Potency", value: "Broad Spectrum", icon: "fas fa-shield-virus" },
  { label: "Botanical Purity", value: "100% Unprocessed", icon: "fas fa-certificate" },
  { label: "Mineral Content", value: "Calcium, Iron", icon: "fas fa-atom" }
]
  },  {
    id: 91,
    sku: "LVS-EUC-91",
    name: "Eucalyptus Leaves (Safeda Patti)",
    brand: "CHEF SELECT PREMIUM",
    slug: "eucalyptus-leaves",
    category: "Medicinal Leaves",
    form: "Dried Leaves",
    tags: ["congestion", "steam", "asthma"],
    unitType: "g",
    mrpPerUnit: 3.80,
    discountPercent: 31,
    weightOptions: [50],
    defaultWeight: 50,
    stock: 85,
    inStock: true,
    rating: 4.7,
    ratingCount: 310,
    gallery: ["/images/eucalyptus-leaves.jpg"],
    description: "Premium Eucalyptus globulus leaves with 70% cineole (eucalyptol) content, functioning as a potent respiratory mucokinetic and bronchodilator. This aromatic botanical provides immediate relief from sinus barotrauma and bronchial congestion through β2-adrenergic stimulation while delivering natural insecticidal fumigation and topical analgesic benefits for myofascial pain syndromes.",
benefits: [
  "Potent Respiratory Mucokinetic & Expectorant Action",
  "Immediate Relief from Sinus Barotrauma & Congestion",
  "Natural β2-Adrenergic Bronchodilator Support",
  "Effective Insecticidal Fumigation & Repellent Properties",
  "Topical Analgesic for Myofascial & Arthralgic Pain"
],
usage: [
  { title: "Respiratory Steam Therapy", icon: "fas fa-hand-holding-water", text: "Add 20g leaves to boiling water; inhale medicated steam for 10-15 minutes with head covered for sinus decongestion." },
  { title: "Bronchodilator Infusion", icon: "fas fa-lungs", text: "Steep 5g leaves in hot water; consume as tea during asthma exacerbations or bronchitic episodes." },
  { title: "Topical Analgesic Compress", icon: "fas fa-hand-paper", text: "Prepare strong decoction; apply warm compress to affected joints or muscles for pain relief." }
],
nutritionDetails: [
  { label: "Active Monoterpene", value: "Cineole 70%", icon: "fas fa-atom" },
  { label: "Flavonoid Complex", value: "Rutin, Quercetin", icon: "fas fa-leaf" },
  { label: "Therapeutic Potency", value: "High (Pharmaceutical Grade)", icon: "fas fa-certificate" },
  { label: "Botanical Integrity", value: "100% Shade-Dried", icon: "fas fa-leaf" },
  { label: "Volatile Oil Yield", value: "2.5% Essential Oil", icon: "fas fa-oil-can" }
]
  },
  {
    id: 92,
    sku: "LVS-CUR-92",
    name: "Curry Leaves (Kari Patta)",
    brand: "CHEF SELECT PREMIUM",
    slug: "curry-leaves",
    category: "Medicinal Leaves",
    form: "Dried Leaves",
    tags: ["hair-health", "weight-loss", "digestion"],
    unitType: "g",
    mrpPerUnit: 4.80,
    discountPercent: 29,
    weightOptions: [50],
    defaultWeight: 50,
    stock: 65,
    inStock: true,
    rating: 4.8,
    ratingCount: 380,
    gallery: ["/images/curry-leaves.jpg"],
   description: "Murraya koenigii leaves containing unique carbazole alkaloids and high-iron chlorophyllic complexes, functioning as a comprehensive trichological restorative and metabolic modulator. This culinary-medicinal botanical prevents premature hair melanin depletion while enhancing hepatic β-oxidation for weight management and modulating lipidemic parameters through unique phytosterol complexes.",
benefits: [
  "Prevents Premature Hair Melanin Depletion & Alopecia",
  "Enhances Hepatic β-Oxidation for Weight Management",
  "Modulates Serum Lipidemic Parameters Naturally",
  "Rich in Vision-Protective Vitamin A & Carotenoids",
  "Comprehensive Systemic Detoxification Support"
],
usage: [
  { title: "Trichological Restoration Protocol", icon: "fas fa-female", text: "Infuse 50g leaves in 200ml coconut oil until leaves char; filter and apply daily to scalp for 3 months." },
  { title: "Metabolic Enhancement", icon: "fas fa-running", text: "Chew 8-10 fresh leaves each morning or add 10g powder to meals for sustained metabolic activation." },
  { title: "Culinary Phytotherapy", icon: "fas fa-utensils", text: "Use as flavor base in tempering to deliver therapeutic benefits while enhancing food bioavailability." }
],
nutritionDetails: [
  { label: "Elemental Calcium", value: "830mg/100g (Osteogenic)", icon: "fas fa-bone" },
  { label: "Heme-Iron Equivalence", value: "High Bioavailability", icon: "fas fa-dot-circle" },
  { label: "Dietary Fiber", value: "6.4g/100g (Prebiotic)", icon: "fas fa-seedling" },
  { label: "Vitamin A Activity", value: "7560 IU/100g", icon: "fas fa-eye" },
  { label: "Carbazole Alkaloids", value: "Mahanimbine Complex", icon: "fas fa-atom" }
]
  },
  {
    id: 93,
    sku: "LVS-BAN-93",
    name: "Banafsha Leaves (Wild Violet)",
    brand: "CHEF SELECT PREMIUM",
    slug: "banafsha-leaves",
    category: "Medicinal Leaves",
    form: "Dried Leaves",
    tags: ["fever", "cough", "flu"],
    unitType: "g",
    mrpPerUnit: 13.00,
    discountPercent: 23,
    weightOptions: [50],
    defaultWeight: 50,
    stock: 20,
    inStock: true,
    rating: 4.6,
    ratingCount: 95,
    gallery: ["/images/banafsha-leaves.jpg"],
   description: "Wild-harvested Viola odorata leaves from Himalayan ecosystems, containing salicylic acid precursors and unique violine alkaloids. This febrifuge botanical provides rapid pyrexia reduction through prostaglandin modulation while delivering potent antitussive and expectorant actions for upper respiratory irritations and inflammatory bronchial conditions.",
benefits: [
  "Rapid Pyrexia Reduction through Prostaglandin Modulation",
  "Potent Antitussive for Dry, Irritative Cough Reflex",
  "Effective Mucolytic for Respiratory Congestion",
  "Soothes Neurogenic Headaches & Cephalic Tension",
  "Traditional Joshanda Base for Upper Respiratory Health"
],
usage: [
  { title: "Febrifuge Protocol", icon: "fas fa-thermometer-three-quarters", text: "Prepare decoction with 10g leaves in 500ml water reduced to 250ml; consume warm every 4 hours during fever." },
  { title: "Respiratory Soothing", icon: "fas fa-lungs", text: "Steep 5g leaves with honey and lemon for soothing antitussive tea during dry cough episodes." },
  { title: "Traditional Joshanda", icon: "fas fa-mug-hot", text: "Combine with tulsi, ginger, and black pepper for comprehensive respiratory support formulation." }
],
nutritionDetails: [
  { label: "Expectorant Saponins", value: "Viola-Saponin Complex", icon: "fas fa-atom" },
  { label: "Salicylate Precursors", value: "Natural Aspirin Analog", icon: "fas fa-tablets" },
  { label: "Active Alkaloid", value: "Violine 0.1%", icon: "fas fa-atom" },
  { label: "Mucilaginous Content", value: "High (Demulcent)", icon: "fas fa-droplet" },
  { label: "Flavonoid Profile", value: "Rutin, Vitexin", icon: "fas fa-leaf" }
]
  },
  {
    id: 94,
    sku: "LVS-PAP-94",
    name: "Dried Papaya Leaves (Papita Patti)",
    brand: "CHEF SELECT PREMIUM",
    slug: "papaya-leaves",
    category: "Medicinal Leaves",
    form: "Dried Leaves",
    tags: ["platelets", "dengue-support", "digestion"],
    unitType: "g",
    mrpPerUnit: 6.00,
    discountPercent: 26,
    weightOptions: [50],
    defaultWeight: 50,
    stock: 45,
    inStock: true,
    rating: 4.9,
    ratingCount: 890,
    gallery: ["/images/papaya-leaves.jpg"],
    description: "Carica papaya leaves standardized for papain enzymatic activity and unique acetogenins, functioning as a hematological restorative and immunomodulatory botanical. This therapeutic leaf provides rapid thrombocytopoietic stimulation during viral hemorrhagic fevers while delivering potent proteolytic digestive support and comprehensive immunoenhancement through unique cytokine modulation.",
benefits: [
  "Rapid Thrombocytopoietic Stimulation & Plateletogenesis",
  "Critical Support for Dengue & Viral Hemorrhagic Fevers",
  "Potent Proteolytic Digestive Enzyme Complex",
  "Comprehensive Immunomodulatory & Cytokine Regulation",
  "Hematological Purification & Viral Load Reduction"
],
usage: [
  { title: "Hematological Crisis Protocol", icon: "fas fa-tint", text: "Juice 10 fresh leaves or prepare concentrated decoction (30g/200ml); consume 30ml every 6 hours during platelet crisis." },
  { title: "Digestive Enzyme Therapy", icon: "fas fa-stomach", text: "Consume 5g powder with meals to enhance protein digestion and reduce pancreatic enzyme demand." },
  { title: "Immunological Fortification", icon: "fas fa-shield-alt", text: "Take regular infusion during seasonal transitions or viral exposure periods for preventive immunoenhancement." }
],
nutritionDetails: [
  { label: "Proteolytic Enzyme", value: "Papain 10,000 USP", icon: "fas fa-atom" },
  { label: "Plateletogenic Compounds", value: "Acetogenin Complex", icon: "fas fa-tint" },
  { label: "Ascorbic Acid", value: "High (Immunological)", icon: "fas fa-lemon" },
  { label: "Vitamin A Activity", value: "High (Mucosal)", icon: "fas fa-eye" },
  { label: "Carpaine Alkaloids", value: "Cardioprotective", icon: "fas fa-heart" }
]
  },
  {
    id: 95,
    sku: "LVS-GAW-95",
    name: "Gawzaban Leaves (Borage Leaves)",
    brand: "CHEF SELECT PREMIUM",
    slug: "gawzaban-leaves",
    category: "Medicinal Leaves",
    form: "Dried Leaves",
    tags: ["stress-relief", "heart-health", "brain-tonic"],
    unitType: "g",
    mrpPerUnit: 7.60,
    discountPercent: 26,
    weightOptions: [50],
    defaultWeight: 50,
    stock: 35,
    inStock: true,
    rating: 4.7,
    ratingCount: 130,
    gallery: ["/images/gawzaban-leaves.jpg"],
   description: "Borago officinalis (Gawzaban) leaves with 30% mucilaginous content, functioning as a premier cardiocerebral tonic in Unani medicine. This specialized botanical provides comprehensive adrenergic modulation for stress resilience, enhances myocardial contractility while stabilizing rhythm, and delivers potent antipyretic cooling for systemic Pitta imbalances through unique gamma-linolenic acid precursors.",
benefits: [
  "Premier Cardio-Cerebral Tonic & Neuroprotective",
  "Stabilizes Myocardial Rhythm & Contractility",
  "Comprehensive Adrenergic Modulation for Stress",
  "Potent Antipyretic Cooling for Systemic Pitta",
  "Reduces Adrenocortical Hyperactivity & Burnout"
],
usage: [
  { title: "Cardiac Rhythm Stabilization", icon: "fas fa-heartbeat", text: "Steep 7g leaves in hot water for 15 minutes; consume twice daily for palpitation and tachycardia management." },
  { title: "Neuroendocrine Balance", icon: "fas fa-brain", text: "Take 5g infusion at bedtime with rose water for HPA axis modulation and restorative sleep enhancement." },
  { title: "Pitta Pacification Protocol", icon: "fas fa-snowflake", text: "Use as cooling compress or consume cold infusion during summer months for heat stress management." }
],
nutritionDetails: [
  { label: "Electrolyte Potassium", value: "High (Cardiac)", icon: "fas fa-atom" },
  { label: "Mucilaginous Content", value: "30% (Demulcent)", icon: "fas fa-droplet" },
  { label: "B-Complex Vitamins", value: "Complete Spectrum", icon: "fas fa-vitamin" },
  { label: "Lipid Profile", value: "0g Saturated Fat", icon: "fas fa-oil-can" },
  { label: "Gamma-Linolenic Precursors", value: "GLA Formation", icon: "fas fa-atom" }
]
  },
  {
    id: 96,
    sku: "LVS-LEM-96",
    name: "Dried Lemon Grass",
    brand: "CHEF SELECT PREMIUM",
    slug: "lemon-grass",
    category: "Medicinal Leaves",
    form: "Dried Leaves",
    tags: ["weight-loss", "detox-tea", "digestion"],
    unitType: "g",
    mrpPerUnit: 5.60,
    discountPercent: 28,
    weightOptions: [50],
    defaultWeight: 50,
    stock: 55,
    inStock: true,
    rating: 4.8,
    ratingCount: 450,
    gallery: ["/images/lemon-grass.jpg"],
   description: "Cymbopogon citratus leaves with 70% citral content, functioning as a metabolic thermogenic and hepatobiliary detoxifier. This caffeine-free botanical enhances basal metabolic rate through mitochondrial uncoupling while providing comprehensive digestive carminative, anxiolytic, and lipid-modulating benefits through unique terpene alcohol complexes and antioxidant networks.",
benefits: [
  "Metabolic Thermogenesis & Mitochondrial Uncoupling",
  "Comprehensive Hepatobiliary Detoxification",
  "Natural Anxiolytic & GABAergic Modulation",
  "Reduces Visceral Adiposity & Water Retention",
  "Modulates Serum Lipidemic & Glycemic Parameters"
],
usage: [
  { title: "Metabolic Activation Protocol", icon: "fas fa-running", text: "Consume 10g infusion 30 minutes before meals thrice daily for sustained metabolic enhancement." },
  { title: "Detoxification Kahwa", icon: "fas fa-mug-hot", text: "Prepare traditional kahwa with green tea, cinnamon, and honey for comprehensive detox ritual." },
  { title: "Musculoskeletal Relaxation", icon: "fas fa-bath", text: "Add 50g leaves to warm bath water for myofascial relaxation and aromatherapeutic benefits." }
],
nutritionDetails: [
  { label: "Active Aldehyde", value: "Citral 70%", icon: "fas fa-atom" },
  { label: "Manganese Content", value: "175% RDA", icon: "fas fa-atom" },
  { label: "Elemental Potassium", value: "150mg/100g", icon: "fas fa-atom" },
  { label: "Thermic Value", value: "0 kcal (Non-Caloric)", icon: "fas fa-bolt" },
  { label: "Antioxidant Network", value: "Flavonoid-Rich", icon: "fas fa-leaf" }
]
  },
  {
    id: 97,
    sku: "LVS-ARU-97",
    name: "Arusa Leaves (Barg-e-Arusa)",
    brand: "CHEF SELECT PREMIUM",
    slug: "arusa-leaves",
    category: "Medicinal Leaves",
    form: "Dried Leaves",
    tags: ["asthma", "bronchitis", "cough"],
    unitType: "g",
    mrpPerUnit: 5.20,
    discountPercent: 27,
    weightOptions: [50],
    defaultWeight: 50,
    stock: 40,
    inStock: true,
    rating: 4.5,
    ratingCount: 65,
    gallery: ["/images/arusa-leaves.jpg"],
    description: "Adhatoda vasica (Arusa) leaves standardized for 0.8% vasicine alkaloid content, functioning as a potent bronchodilator and respiratory mucoregulator. This specialized botanical provides comprehensive pulmonary support through β2-adrenergic stimulation, reduces bronchial hyperreactivity, and enhances ciliary clearance while modulating inflammatory cytokine cascades in chronic obstructive pulmonary conditions.",
benefits: [
  "Potent Bronchodilator & Respiratory Mucoregulator",
  "Reduces Bronchial Hyperreactivity & Wheezing",
  "Enhances Mucociliary Clearance & Expectoration",
  "Modulates Inflammatory Cytokine Cascades",
  "Supports Pulmonary Immunity & Alveolar Integrity"
],
usage: [
  { title: "Bronchial Crisis Management", icon: "fas fa-lungs", text: "Prepare decoction with 10g leaves in 300ml water; consume 100ml every 8 hours during asthma exacerbations." },
  { title: "Chronic Pulmonary Support", icon: "fas fa-lungs", text: "Take 5g infusion twice daily as maintenance therapy for COPD, chronic bronchitis, or bronchiectasis." },
  { title: "Respiratory Syrup Base", icon: "fas fa-prescription-bottle", text: "Use as primary ingredient in traditional cough syrup formulations with honey and other respiratory herbs." }
],
nutritionDetails: [
  { label: "Active Alkaloid", value: "Vasicine 0.8%", icon: "fas fa-atom" },
  { label: "Therapeutic Potency", value: "High (Standardized)", icon: "fas fa-certificate" },
  { label: "Saponin Content", value: "Present (Expectorant)", icon: "fas fa-atom" },
  { label: "Application Format", value: "Medicinal Decoction", icon: "fas fa-flask" },
  { label: "Safety Profile", value: "Traditional Use Documented", icon: "fas fa-shield-alt" }
]
  },
  {
    id: 98,
    sku: "LVS-BAM-98",
    name: "Bamboo Leaves (Bans Patti)",
    brand: "CHEF SELECT PREMIUM",
    slug: "bamboo-leaves",
    category: "Medicinal Leaves",
    form: "Dried Leaves",
    tags: ["silica", "hair-nails", "bone-health"],
    unitType: "g",
    mrpPerUnit: 9.00,
    discountPercent: 29,
    weightOptions: [50],
    defaultWeight: 50,
    stock: 25,
    inStock: true,
    rating: 4.4,
    ratingCount: 42,
    gallery: ["/images/bamboo-leaves.jpg"],
    description: "Bambusa vulgaris leaves containing 70% amorphous silica, functioning as a premier connective tissue regenerative and osteogenic botanical. This unique phytomineral source provides bioavailable orthosilicic acid for collagen biosynthesis, enhances bone mineral density, and supports articular cartilage integrity while improving dermal elasticity and appendageal strength through silicon-dependent enzyme activation.",
benefits: [
  "Premier Bioavailable Orthosilicic Acid Source",
  "Enhances Collagen Biosynthesis & Cross-Linking",
  "Improves Bone Mineral Density & Osteogenesis",
  "Supports Articular Cartilage Integrity & Lubrication",
  "Enhances Dermal Elasticity & Appendageal Strength"
],
usage: [
  { title: "Connective Tissue Regeneration", icon: "fas fa-dna", text: "Steep 7g leaves in hot water for 15 minutes; consume daily for 90 days for measurable collagen enhancement." },
  { title: "Osteogenic Support Protocol", icon: "fas fa-bone", text: "Combine with calcium-rich herbs and consume regularly for preventive bone density maintenance." },
  { title: "Dermatological Enhancement", icon: "fas fa-female", text: "Use as facial steam or consume infusion for improvement in skin elasticity and reduction of fine lines." }
],
nutritionDetails: [
  { label: "Amorphous Silica", value: "70% (Bioavailable)", icon: "fas fa-atom" },
  { label: "Electrolyte Potassium", value: "Present (Cellular)", icon: "fas fa-atom" },
  { label: "Dietary Fiber", value: "High (Structural)", icon: "fas fa-seedling" },
  { label: "Thermic Value", value: "Low (Nutrient-Dense)", icon: "fas fa-bolt" },
  { label: "Trace Minerals", value: "Complete Spectrum", icon: "fas fa-atom" }
]
  },
  {
    id: 99,
    sku: "LVS-SAN-99",
    name: "Sandalwood Leaves",
    brand: "CHEF SELECT PREMIUM",
    slug: "sandal-leaves",
    category: "Medicinal Leaves",
    form: "Dried Leaves",
    tags: ["cooling", "skin-glow", "meditation"],
    unitType: "g",
    mrpPerUnit: 12.00,
    discountPercent: 25,
    weightOptions: [50],
    defaultWeight: 50,
    stock: 15,
    inStock: true,
    rating: 4.8,
    ratingCount: 28,
    gallery: ["/images/sandal-leaves.jpg"],
    description: "Santalum album leaves with trace santalol volatile oils, functioning as a potent psychosomatic coolant and dermal rejuvenant. This rare aromatic botanical provides immediate reduction of systemic Pitta manifestations, enhances meditative states through olfactory-limbic modulation, and improves cutaneous microcirculation while reducing inflammatory dermatological conditions through unique sesquiterpene alcohols.",
benefits: [
  "Potent Psychosomatic Cooling & Pitta Reduction",
  "Enhances Meditative States & Limbic Modulation",
  "Improves Cutaneous Microcirculation & Complexion",
  "Reduces Inflammatory Dermatological Conditions",
  "Rare Aromatic Collection with Spiritual Significance"
],
usage: [
  { title: "Meditative Enhancement", icon: "fas fa-spa", text: "Burn dried leaves as incense or use in aromatherapy diffuser during meditation practices for enhanced focus." },
  { title: "Dermatological Rejuvenation", icon: "fas fa-female", text: "Prepare facial steam with leaves or add infusion to skincare routine for complexion enhancement." },
  { title: "Pitta Pacification", icon: "fas fa-snowflake", text: "Consume weak infusion during summer or inflammatory conditions for systemic cooling effect." }
],
nutritionDetails: [
  { label: "Volatile Oil Content", value: "Trace Santalols", icon: "fas fa-oil-can" },
  { label: "Antioxidant Capacity", value: "Moderate ORAC", icon: "fas fa-shield-alt" },
  { label: "Botanical Category", value: "Rare Aromatic", icon: "fas fa-leaf" },
  { label: "Purity Standard", value: "100% Authentic", icon: "fas fa-certificate" },
  { label: "Spiritual Significance", value: "Sacred Herb", icon: "fas fa-spa" }
]
  },
  {
    id: 100,
    sku: "LVS-DAN-100",
    name: "Dandelion Leaves (Kasni Patti)",
    brand: "CHEF SELECT PREMIUM",
    slug: "dandelion-leaves",
    category: "Medicinal Leaves",
    form: "Dried Leaves",
    tags: ["liver-detox", "kidney", "water-weight"],
    unitType: "g",
    mrpPerUnit: 8.40,
    discountPercent: 28,
    weightOptions: [50],
    defaultWeight: 50,
    stock: 30,
    inStock: true,
    rating: 4.7,
    ratingCount: 112,
    gallery: ["/images/dandelion-leaves.jpg"],
    description: "Taraxacum officinale leaves containing 500% RDA vitamin K1 per serving, functioning as a premier hepatorenal detoxifier and natural diuretic. This bitter botanical provides comprehensive choleretic and nephroprotective actions, enhances Phase II hepatic detoxification enzymes, and modulates fluid balance through potassium-sparing diuresis while delivering exceptional fat-soluble vitamin support.",
benefits: [
  "Premier Hepatorenal Detoxification & Choleretic",
  "Comprehensive Potassium-Sparing Diuretic Action",
  "Exceptional Vitamin K1 (500% RDA) Provision",
  "Enhances Hepatic Phase II Detoxification Enzymes",
  "Potent Bitter Tonic for Digestive & Metabolic Health"
],
usage: [
  { title: "Hepatobiliary Cleansing", icon: "fas fa-pills", text: "Consume 10g infusion twice daily for 21 days as spring detox protocol for liver and gallbladder support." },
  { title: "Edema Management", icon: "fas fa-hand-holding-water", text: "Take 5g tea thrice daily as natural diuretic for premenstrual fluid retention or mild hypertension." },
  { title: "Vitamin K Optimization", icon: "fas fa-tint", text: "Incorporate regularly in diet for patients on anticoagulants (under supervision) or bone health support." }
],
nutritionDetails: [
  { label: "Vitamin K1", value: "500% RDA/Serving", icon: "fas fa-tint" },
  { label: "Vitamin A Activity", value: "100% RDA Beta-Carotene", icon: "fas fa-carrot" },
  { label: "Electrolyte Potassium", value: "High (Cellular)", icon: "fas fa-atom" },
  { label: "Dietary Fiber", value: "3g/Serving", icon: "fas fa-seedling" },
  { label: "Bitter Principles", value: "Taraxacin Complex", icon: "fas fa-atom" }
]
  }
];