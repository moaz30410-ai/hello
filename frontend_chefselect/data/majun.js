export const MAJUN_PRODUCTS = [
  {
    id: 101,
    sku: "MJN-DAB-101",
    name: "Majun Dabeed-ul-Ward",
    brand: "UNANI HERITAGE",
    slug: "majun-dabeed-ul-ward",
    category: "Majun",
    form: "Paste",
    tags: ["liver-health", "stomach", "inflammation", "hepatoprotective", "gastrointestinal"],
    unitType: "g",
    mrpPerUnit: 1.60,
    discountPercent: 20,
    weightOptions: [125, 250, 500],
    defaultWeight: 250,
    stock: 45,
    inStock: true,
    rating: 4.7,
    ratingCount: 85,
    isBestSeller: false,
    gallery: ["/images/majun-dabeed.jpg"],
    description: "Classical Unani formulation centered on Rosa damascena distillate and hepatoprotective botanicals, specifically designed for 'Warm-e-Kabid' (hepatic inflammation) and 'Zof-e-Meda' (gastric weakness). This specialized majun modulates hepatic Phase I/II detoxification enzymes while providing comprehensive gastrointestinal mucosal protection through its unique mucilaginous-phenolic matrix. Its cooling 'Barid Mizaj' addresses inflammatory humoral imbalances while supporting hematopoiesis through iron-copper synergy.",
    benefits: [
      "Comprehensive Hepatoprotective & Phase II Detoxification Support",
      "Modulates Inflammatory Cytokine Cascades in Gastrointestinal Tract",
      "Strengthens Gastric Mucosal Integrity & Digestive Capacity",
      "Addresses Chronic Gastritis & Inflammatory Bowel Conditions",
      "Enhances Hematopoietic Function Through Iron-Copper Synergy"
    ],
    usage: [
      { 
        title: "Hepato-Gastric Protocol", 
        icon: "fas fa-sync-alt", 
        text: "Consume 5-10g with 250ml Arq-e-Kasni (chicory water) each morning for comprehensive hepatic-gastrointestinal support." 
      },
      { 
        title: "Inflammatory Management Therapy", 
        icon: "fas fa-fire-extinguisher", 
        text: "Take 5g twice daily during inflammatory flare-ups or after hepatotoxic exposures (alcohol, medications)." 
      },
      { 
        title: "Preventive Maintenance Regimen", 
        icon: "fas fa-shield-alt", 
        text: "Use 5g daily as preventive therapy for individuals with familial hepatic or gastric inflammatory tendencies." 
      }
    ],
    nutritionDetails: [
      { label: "Rose Phenolics", value: "High Gallic Acid", icon: "fas fa-rose" },
      { label: "Honey Matrix", value: "60% Therapeutic Base", icon: "fas fa-honey-pot" },
      { label: "Mucilaginous Compounds", value: "Gastroprotective", icon: "fas fa-seedling" },
      { label: "Iron-Copper Complex", value: "Hematopoietic", icon: "fas fa-atom" },
      { label: "Cooling Potency", value: "Barid Mizaj", icon: "fas fa-snowflake" }
    ]
  },
  {
    id: 102,
    sku: "MJN-FAL-102",
    name: "Majun Falasfa",
    brand: "UNANI HERITAGE",
    slug: "majun-falasfa",
    category: "Majun",
    form: "Paste",
    tags: ["kidney-health", "back-pain", "nerves", "thermogenic", "neuromuscular"],
    unitType: "g",
    mrpPerUnit: 1.80,
    discountPercent: 22,
    weightOptions: [125, 250, 500],
    defaultWeight: 250,
    stock: 30,
    inStock: true,
    rating: 4.8,
    ratingCount: 110,
    isBestSeller: true,
    gallery: ["/images/majun-falasfa.jpg"],
    description: "Sophisticated thermogenic formulation based on Aristotelian humoral principles ('Falasfa' translates to Philosophy), specifically addressing 'Bardiyat' (cold imbalances) affecting renal and neuromuscular systems. This 'Har Mizaj' (hot potency) majun contains unique piperine-zingerone complexes that enhance renal perfusion while providing comprehensive neuromuscular stimulation through TRPV1 receptor modulation. Traditionally indicated for 'Waja-uz-Zahr' (back pain) exacerbated by cold exposure.",
    benefits: [
      "Enhances Renal Perfusion & Nephron Function Through Vasodilation",
      "Potent Neuromuscular Stimulation for Myofascial Pain Syndromes",
      "Comprehensive Renal-Bladder Tonic for Cold-Weather Dysfunction",
      "Nerve Axonal Regeneration & Conduction Velocity Enhancement",
      "Improves Gastrointestinal Motility & Nutrient Assimilation"
    ],
    usage: [
      { 
        title: "Winter Renal-Neural Protocol", 
        icon: "fas fa-snowflake", 
        text: "Take 5g with warm milk containing a pinch of saffron before bedtime during cold seasons for renal-neural optimization." 
      },
      { 
        title: "Myofascial Pain Management", 
        icon: "fas fa-hands-helping", 
        text: "Consume 5g twice daily with ginger tea for chronic back pain and myofascial trigger point management." 
      },
      { 
        title: "Athletic Thermal Support", 
        icon: "fas fa-running", 
        text: "Use before cold-environment training sessions to maintain core temperature and prevent exercise-induced renal stress." 
      }
    ],
    nutritionDetails: [
      { label: "Piperine-Zingerone", value: "15% Synergistic", icon: "fas fa-pepper-hot" },
      { label: "Thermic Energy", value: "48 kcal (Har)", icon: "fas fa-thermometer-three-quarters" },
      { label: "TRPV1 Modulators", value: "Capsaicin Analogues", icon: "fas fa-atom" },
      { label: "Renal Vasodilators", value: "Natural Complex", icon: "fas fa-tint" },
      { label: "Potency Classification", value: "Har Mizaj", icon: "fas fa-fire" }
    ]
  },
  {
    id: 103,
    sku: "MJN-ARA-103",
    name: "Majun Arad Khurma",
    brand: "UNANI HERITAGE",
    slug: "majun-arad-khurma",
    category: "Majun",
    form: "Paste",
    tags: ["vitality", "stamina", "nutrition", "anabolic", "hematological"],
    unitType: "g",
    mrpPerUnit: 2.20,
    discountPercent: 18,
    weightOptions: [125, 250, 500],
    defaultWeight: 250,
    stock: 25,
    inStock: true,
    rating: 4.6,
    ratingCount: 95,
    isBestSeller: false,
    gallery: ["/images/majun-khurma.jpg"],
    description: "Phoenix dactylifera-based nutritional matrix enhanced with anabolic botanicals, specifically formulated for 'Zof-e-Umumi' (general debility) and 'Qillat-e-Quwat' (diminished strength). This comprehensive formulation provides exceptional bioavailable iron-polyphenol complexes for hematological support while delivering sustained mitochondrial ATP production through unique date sugar-mineral synergy. Its specialized herbal matrix supports muscle protein synthesis and glycogen supercompensation.",
    benefits: [
      "Enhances Mitochondrial Biogenesis & ATP Production Efficiency",
      "Promotes Muscle Protein Synthesis & Glycogen Supercompensation",
      "Rich in Bioavailable Iron-Polyphenol Hematological Complexes",
      "Comprehensive Vitality Restoration for Convalescent States",
      "Supports Oxygen Transport & Aerobic Performance Optimization"
    ],
    usage: [
      { 
        title: "Performance Nutrition Protocol", 
        icon: "fas fa-dumbbell", 
        text: "Consume 10g with warm milk 30 minutes before training and immediately after for enhanced anabolic response." 
      },
      { 
        title: "Convalescent Recovery Therapy", 
        icon: "fas fa-user-md", 
        text: "Take 10g twice daily with dates milk during post-illness or post-surgical recovery phases." 
      },
      { 
        title: "Hematological Support Regimen", 
        icon: "fas fa-tint", 
        text: "Use daily for 40 days to address athletic anemia or iron-deficient states without gastrointestinal distress." 
      }
    ],
    nutritionDetails: [
      { label: "Date Phytomatrix", value: "40% Bioactive", icon: "fas fa-apple-alt" },
      { label: "Heme-Iron Analogues", value: "High Bioavailability", icon: "fas fa-atom" },
      { label: "Anabolic Botanicals", value: "Muscle-Specific", icon: "fas fa-leaf" },
      { label: "Glycogen Precursors", value: "Date Sugar Complex", icon: "fas fa-weight" },
      { label: "Mineral Synergy", value: "Potassium-Magnesium", icon: "fas fa-gem" }
    ]
  },
  {
    id: 104,
    sku: "MJN-CHO-104",
    name: "Majun Chobchini",
    brand: "UNANI HERITAGE",
    slug: "majun-chobchini",
    category: "Majun",
    form: "Paste",
    tags: ["joint-pain", "blood-purifier", "arthritis", "anti-inflammatory", "uric-acid"],
    unitType: "g",
    mrpPerUnit: 1.92,
    discountPercent: 21,
    weightOptions: [125, 250, 500],
    defaultWeight: 250,
    stock: 20,
    inStock: true,
    rating: 4.5,
    ratingCount: 60,
    isBestSeller: false,
    gallery: ["/images/majun-chobchini.jpg"],
    description: "Smilax china root-based formulation specifically targeting 'Niqris' (gout) and 'Irq-un-Nasa' (sciatica) through comprehensive uricosuric and anti-inflammatory actions. This specialized majun modulates xanthine oxidase activity while enhancing renal uric acid clearance through unique saponin-glycoside complexes. Its blood-purifying properties address 'Fasadi Khoon' (corrupted blood) humoral imbalances involved in inflammatory arthropathies.",
    benefits: [
      "Modulates Xanthine Oxidase Activity for Uric Acid Regulation",
      "Enhances Renal Uric Acid Clearance & Tubular Secretion",
      "Potent Anti-Inflammatory for Inflammatory Arthropathies",
      "Comprehensive Blood Purification & Toxin Clearance",
      "Addresses Sciatic Nerve Inflammation & Radicular Pain"
    ],
    usage: [
      { 
        title: "Gout Management Protocol", 
        icon: "fas fa-hands-helping", 
        text: "Take 5g twice daily with copious water during gout flare-ups or as preventive therapy for hyperuricemia." 
      },
      { 
        title: "Inflammatory Arthritis Therapy", 
        icon: "fas fa-wheelchair", 
        text: "Consume 5g daily with Arq-e-Gulab for comprehensive inflammatory cytokine modulation in rheumatoid conditions." 
      },
      { 
        title: "Detoxification Regimen", 
        icon: "fas fa-recycle", 
        text: "Use for 21-day purification cycles to reduce inflammatory load in autoimmune or metabolic conditions." 
      }
    ],
    nutritionDetails: [
      { label: "Smilax Saponins", value: "12% Bioactive", icon: "fas fa-seedling" },
      { label: "Natural Resin Matrix", value: "Therapeutic Carrier", icon: "fas fa-flask" },
      { label: "Uricosuric Compounds", value: "Renal Clearance", icon: "fas fa-filter" },
      { label: "Anti-Inflammatory Glycosides", value: "COX-2 Selective", icon: "fas fa-capsules" },
      { label: "Blood Purifiers", value: "Multiple Pathways", icon: "fas fa-tint" }
    ]
  },
  {
    id: 105,
    sku: "MJN-SAN-105",
    name: "Majun Sang-e-Sar-e-Mahi",
    brand: "UNANI HERITAGE",
    slug: "majun-stone-relief",
    category: "Majun",
    form: "Paste",
    tags: ["kidney-stone", "bladder", "urinary-health", "litholytic", "diuretic"],
    unitType: "g",
    mrpPerUnit: 2.08,
    discountPercent: 23,
    weightOptions: [125, 250, 500],
    defaultWeight: 250,
    stock: 15,
    inStock: true,
    rating: 4.4,
    ratingCount: 45,
    isBestSeller: false,
    gallery: ["/images/majun-sang.jpg"],
    description: "Specialized 'Stone-Fish Head' formulation containing unique mineral-complexing botanicals and crystallisation inhibitors. This majun addresses 'Hasat-e-Kullya' (renal calculi) through multiple mechanisms: citrate-potassium synergy for urine alkalinization, mucilaginous compounds for stone surface modification, and spasmolytic agents for ureteral relaxation. Its traditional name references the fish-head shaped calculi it specifically targets for dissolution.",
    benefits: [
      "Facilitates Calculus Dissolution Through Urine Alkalinization",
      "Enhances Renal Toxin Clearance & Diuresis",
      "Relieves Urinary Tract Irritation & Spasmodic Pain",
      "Natural Diuretic Action Without Electrolyte Depletion",
      "Provides Comprehensive Nephron Protection & Support"
    ],
    usage: [
      { 
        title: "Stone Management Protocol", 
        icon: "fas fa-gem", 
        text: "Take 5g with 500ml lemon water each morning to enhance citrate excretion and urinary pH modulation." 
      },
      { 
        title: "Preventive Maintenance Therapy", 
        icon: "fas fa-shield-alt", 
        text: "Use 5g daily for individuals with recurrent stone formation or family history of nephrolithiasis." 
      },
      { 
        title: "Urinary Comfort Support", 
        icon: "fas fa-hand-holding-water", 
        text: "Consume during urinary tract infections or irritative voiding symptoms for soothing and antimicrobial support." 
      }
    ],
    nutritionDetails: [
      { label: "Citrate-Potassium", value: "High Concentration", icon: "fas fa-atom" },
      { label: "Mineral Complexing Agents", value: "Phytate-Rich", icon: "fas fa-seedling" },
      { label: "Hydrosol Matrix", value: "Natural Diuretic Base", icon: "fas fa-tint" },
      { label: "Mucilaginous Compounds", value: "Stone Surface Modification", icon: "fas fa-seedling" },
      { label: "Spasmolytic Botanicals", value: "Ureteral Relaxation", icon: "fas fa-spa" }
    ]
  },
  {
    id: 106,
    sku: "MJN-MUG-106",
    name: "Majun Mughalliz Jawahar Wali",
    brand: "UNANI HERITAGE",
    slug: "majun-mughalliz",
    category: "Majun",
    form: "Paste",
    tags: ["vitality", "premium-tonic", "nervous-system", "gem-therapy", "neuroregenerative"],
    unitType: "g",
    mrpPerUnit: 3.80,
    discountPercent: 21,
    weightOptions: [125, 250, 500],
    defaultWeight: 250,
    stock: 20,
    inStock: true,
    rating: 4.9,
    ratingCount: 140,
    isBestSeller: true,
    gallery: ["/images/majun-mughalliz.jpg"],
    description: "Elite formulation incorporating precious gemstone incinerates (Jawahar) including diamond, pearl, and ruby bhasma within silver-leaf enriched matrix. This 'Mughalliz' (intensely strengthening) majun represents the pinnacle of Unani neuro-regenerative and vitalizing therapy. Its unique mineral-crystalline structure facilitates enhanced neuronal membrane potential and mitochondrial efficiency while providing comprehensive immunological priming through trace element synergy.",
    benefits: [
      "Precious Gemstone Mineral Matrix for Cellular Bioenergetics",
      "Enhances Neuronal Membrane Potential & Conduction Velocity",
      "Comprehensive Vitality & Neuroendocrine System Optimization",
      "Calms Hyperexcitable Cerebral Cortex & Limbic System",
      "Provides Immunological Priming Through Trace Element Synergy"
    ],
    usage: [
      { 
        title: "Elite Neuro-Regenerative Protocol", 
        icon: "fas fa-brain", 
        text: "Take 5g daily with Arq-e-Gawzaban for 40 days for measurable neurocognitive enhancement and stress resilience." 
      },
      { 
        title: "Convalescent Excellence Therapy", 
        icon: "fas fa-user-md", 
        text: "Use during post-illness or surgical recovery for accelerated tissue regeneration and vitality restoration." 
      },
      { 
        title: "Performance Optimization Regimen", 
        icon: "fas fa-trophy", 
        text: "Consume before high-stakes cognitive or physical performance requirements for peak capacity attainment." 
      }
    ],
    nutritionDetails: [
      { label: "Gemstone Bhasma", value: "Diamond-Pearl-Ruby", icon: "fas fa-gem" },
      { label: "Colloidal Silver", value: "Bioavailable Form", icon: "fas fa-atom" },
      { label: "Trace Mineral Spectrum", value: "Complete Profile", icon: "fas fa-gem" },
      { label: "Neurotrophic Compounds", value: "Multiple Pathways", icon: "fas fa-brain" },
      { label: "Potency Classification", value: "Mughalliz Grade", icon: "fas fa-certificate" }
    ]
  },
  {
    id: 107,
    sku: "MJN-USH-107",
    name: "Majun Ushba",
    brand: "UNANI HERITAGE",
    slug: "majun-ushba",
    category: "Majun",
    form: "Paste",
    tags: ["skin-care", "blood-purifier", "itching", "dermatological", "detox"],
    unitType: "g",
    mrpPerUnit: 1.52,
    discountPercent: 21,
    weightOptions: [125, 250, 500],
    defaultWeight: 250,
    stock: 35,
    inStock: true,
    rating: 4.5,
    ratingCount: 75,
    isBestSeller: false,
    gallery: ["/images/majun-ushba.jpg"],
    description: "Smilax officinalis-based formulation specifically targeting 'Hikka' (pruritus) and inflammatory dermatoses through comprehensive hematological purification. This majun modulates 'Fasadi Khoon' (corrupted blood) humoral imbalances that manifest as cutaneous eruptions. Its unique saponin-flavonoid matrix enhances hepatic Phase II detoxification while providing direct antimicrobial action against cutaneous pathogens through systemic distribution.",
    benefits: [
      "Comprehensive Hematological Purification & Toxin Clearance",
      "Clears Inflammatory Acne, Psoriasis & Chronic Dermatoses",
      "Relieves Neurogenic & Histaminergic Pruritus",
      "Provides Systemic Antimicrobial Protection Against Cutaneous Pathogens",
      "Promotes Natural Dermal Radiance Through Internal Detoxification"
    ],
    usage: [
      { 
        title: "Dermatological Detox Protocol", 
        icon: "fas fa-allergies", 
        text: "Consume 5g each morning with warm water before breakfast for 40-day dermatological purification cycle." 
      },
      { 
        title: "Inflammatory Skin Management", 
        icon: "fas fa-user-md", 
        text: "Take during eczema, psoriasis, or acne flare-ups combined with topical applications for comprehensive approach." 
      },
      { 
        title: "Seasonal Allergy Support", 
        icon: "fas fa-wind", 
        text: "Use during seasonal transitions for individuals with histamine-mediated skin conditions or urticaria." 
      }
    ],
    nutritionDetails: [
      { label: "Smilax Sarsaparilla", value: "15% Standardized", icon: "fas fa-seedling" },
      { label: "Sugar Therapeutic Base", value: "65% Preservation", icon: "fas fa-cube" },
      { label: "Blood Purifying Saponins", value: "Multiple Isoforms", icon: "fas fa-tint" },
      { label: "Antimicrobial Flavonoids", value: "Systemic Distribution", icon: "fas fa-shield-virus" },
      { label: "Hepatic Phase II Support", value: "Detox Enhancement", icon: "fas fa-filter" }
    ]
  },
  {
    id: 108,
    sku: "MJN-SUR-108",
    name: "Majun Suranjan",
    brand: "UNANI HERITAGE",
    slug: "majun-suranjan",
    category: "Majun",
    form: "Paste",
    tags: ["joint-pain", "gout", "backache", "anti-rheumatic", "uricolytic"],
    unitType: "g",
    mrpPerUnit: 1.68,
    discountPercent: 19,
    weightOptions: [125, 250, 500],
    defaultWeight: 250,
    stock: 40,
    inStock: true,
    rating: 4.6,
    ratingCount: 88,
    isBestSeller: false,
    gallery: ["/images/majun-suranjan.jpg"],
    description: "Colchicum autumnale-based formulation specifically engineered for 'Niqris' (gouty arthritis) and 'Waja-ul-Mafasil' (joint pain). This specialized majun contains unique colchicine alkaloids that inhibit microtubule polymerization in neutrophils while modulating NLRP3 inflammasome activity. Its comprehensive approach addresses both acute inflammatory flares and chronic uric acid metabolism through multiple pharmacological pathways.",
    benefits: [
      "Inhibits Neutrophil Chemotaxis & Microtubule Polymerization",
      "Modulates NLRP3 Inflammasome Activity in Articular Tissues",
      "Reduces Serum Uric Acid Through Xanthine Oxidase Modulation",
      "Provides Comprehensive Rheumatic Pain Relief & Mobility Enhancement",
      "Supports Bone Matrix Health & Synovial Fluid Viscosity"
    ],
    usage: [
      { 
        title: "Acute Gout Management Protocol", 
        icon: "fas fa-exclamation-triangle", 
        text: "Take 5g at first sign of gout flare with copious water; continue for 3-5 days under supervision." 
      },
      { 
        title: "Chronic Arthritis Maintenance", 
        icon: "fas fa-wheelchair", 
        text: "Consume 3g daily as maintenance therapy for chronic inflammatory arthritis conditions." 
      },
      { 
        title: "Preventive Uric Acid Control", 
        icon: "fas fa-shield-alt", 
        text: "Use during high-purine dietary periods or for individuals with familial hyperuricemia tendencies." 
      }
    ],
    nutritionDetails: [
      { label: "Colchicine Alkaloids", value: "10% Standardized", icon: "fas fa-flask" },
      { label: "Ginger Synergy", value: "5% Zingerone", icon: "fas fa-pepper-hot" },
      { label: "Inflammasome Modulators", value: "NLRP3 Specific", icon: "fas fa-atom" },
      { label: "Uricolytic Compounds", value: "Multi-Pathway", icon: "fas fa-filter" },
      { label: "Anti-Rheumatic Matrix", value: "Comprehensive", icon: "fas fa-leaf" }
    ]
  },
  {
    id: 109,
    sku: "MJN-ZAN-109",
    name: "Majun Zanjabeel",
    brand: "UNANI HERITAGE",
    slug: "majun-zanjabeel",
    category: "Majun",
    form: "Paste",
    tags: ["women-health", "digestion", "warming", "gynecological", "carminative"],
    unitType: "g",
    mrpPerUnit: 1.40,
    discountPercent: 20,
    weightOptions: [125, 250, 500],
    defaultWeight: 250,
    stock: 30,
    inStock: true,
    rating: 4.3,
    ratingCount: 50,
    isBestSeller: false,
    gallery: ["/images/majun-zanjabeel.jpg"],
    description: "Zingiber officinale-dominated formulation with specific focus on 'Qowat-e-Rahim' (uterine strength) and 'Zof-e-Hazm' (digestive weakness). This 'Har Mizaj' majun provides comprehensive thermogenic support for gynecological and gastrointestinal systems through gingerol-shogaol complexes. Its unique formulation addresses 'Bardiyat-e-Rahim' (uterine coldness) while enhancing digestive enzyme secretion and peristaltic function.",
    benefits: [
      "Enhances Uterine Perfusion & Myometrial Contractility",
      "Improves Gastric Enzyme Secretion & Protein Digestion",
      "Relieves Dysmenorrhea & Pelvic Congestion Pain",
      "Provides Systemic Warming for Cold-Dominant Constitutions",
      "Facilitates Intestinal Gas Expulsion & Bloating Relief"
    ],
    usage: [
      { 
        title: "Gynecological Warming Protocol", 
        icon: "fas fa-thermometer-three-quarters", 
        text: "Take 5g twice daily with warm milk during menstrual cycle or for uterine tonic support." 
      },
      { 
        title: "Postprandial Digestive Support", 
        icon: "fas fa-stomach", 
        text: "Consume 5g after protein-rich meals to enhance pepsin activity and reduce post-meal lethargy." 
      },
      { 
        title: "Cold Season Constitutional Support", 
        icon: "fas fa-snowflake", 
        text: "Use regularly during winter months for individuals with cold-dominant humoral constitutions." 
      }
    ],
    nutritionDetails: [
      { label: "Ginger Phytocomplex", value: "High Gingerol", icon: "fas fa-pepper-hot" },
      { label: "B-Vitamin Matrix", value: "Digestive Cofactors", icon: "fas fa-capsules" },
      { label: "Thermogenic Compounds", value: "Shogaol-Rich", icon: "fas fa-fire" },
      { label: "Uterine Tonic Botanicals", value: "Specific Formulation", icon: "fas fa-female" },
      { label: "Carminative Synergy", value: "Multi-Herb", icon: "fas fa-leaf" }
    ]
  },
  {
    id: 110,
    sku: "MJN-SUP-110",
    name: "Majun Supari Pak",
    brand: "UNANI HERITAGE",
    slug: "majun-supari-pak",
    category: "Majun",
    form: "Paste",
    tags: ["women-health", "back-pain", "vitality", "osteogenic", "hormonal"],
    unitType: "g",
    mrpPerUnit: 1.80,
    discountPercent: 20,
    weightOptions: [125, 250, 500],
    defaultWeight: 250,
    stock: 50,
    inStock: true,
    rating: 4.8,
    ratingCount: 130,
    isBestSeller: true,
    gallery: ["/images/majun-supari.jpg"],
    description: "Areca catechu-based formulation specifically engineered for female musculoskeletal and endocrine optimization. This comprehensive majun addresses 'Zof-uz-Zahr' (back weakness) through calcium-alkaloid synergy while modulating female hormonal axis through unique phyto-compounds. Its traditional use spans from postpartum recovery to menopausal support, providing structural integrity and endocrine balance through its specialized botanical matrix.",
    benefits: [
      "Strengthens Vertebral Column & Sacroiliac Structural Integrity",
      "Comprehensive Women's Tonic for Lifecycle Transitions",
      "Enhances Dermal Radiance & Collagen Synthesis",
      "Addresses General Debility & Postpartum Weakness",
      "Modulates Female Hormonal Axis & Menstrual Regularity"
    ],
    usage: [
      { 
        title: "Women's Structural Support Protocol", 
        icon: "fas fa-female", 
        text: "Take 10g morning and evening with warm milk fortified with almonds and saffron for comprehensive support." 
      },
      { 
        title: "Postpartum Recovery Therapy", 
        icon: "fas fa-baby", 
        text: "Use for 40 days following childbirth to restore musculoskeletal integrity and vitality." 
      },
      { 
        title: "Hormonal Balance Regimen", 
        icon: "fas fa-balance-scale", 
        text: "Incorporate during perimenopause or menstrual irregularity for endocrine system support." 
      }
    ],
    nutritionDetails: [
      { label: "Areca Alkaloids", value: "10% Therapeutic", icon: "fas fa-flask" },
      { label: "Bioavailable Calcium", value: "Hydroxyapatite Support", icon: "fas fa-bone" },
      { label: "Phytoestrogenic Compounds", value: "Selective Modulation", icon: "fas fa-atom" },
      { label: "Collagen Precursors", value: "Amino Acid Matrix", icon: "fas fa-dna" },
      { label: "Female Tonic Botanicals", value: "Traditional Synergy", icon: "fas fa-leaf" }
    ]
  },  {
    id: 111,
    sku: "MJN-MUS-111",
    name: "Majun Musaffi Khas",
    brand: "UNANI HERITAGE",
    slug: "majun-musaffi",
    category: "Majun",
    form: "Paste",
    tags: ["blood-purifier", "skin-glow", "detox", "dermatological", "hepatic"],
    unitType: "g",
    mrpPerUnit: 1.60,
    discountPercent: 20,
    weightOptions: [125, 250, 500],
    defaultWeight: 250,
    stock: 25,
    inStock: true,
    rating: 4.5,
    ratingCount: 65,
    isBestSeller: false,
    gallery: ["/images/majun-musaffi.jpg"],
    description: "Intensive hematological purification formulation combining Azadirachta indica and Smilax species for comprehensive 'Tasfiya-e-Khoon' (blood cleansing). This specialized majun addresses 'Khalyan' (skin blemishes) and inflammatory dermatoses through hepatic Phase II detoxification enhancement and microbial endotoxin clearance. Its unique phytochemical matrix targets melanogenesis pathways while providing systemic antimicrobial protection against cutaneous pathogens.",
    benefits: [
      "Intensive Hematological Purification & Toxin Clearance",
      "Reduces Hyperpigmentation & Post-Inflammatory Erythema",
      "Provides Systemic Antimicrobial Protection Against Cutaneous Pathogens",
      "Comprehensive Systemic Cleanser for Metabolic Waste Products",
      "Promotes Natural Dermal Radiance Through Internal Detoxification"
    ],
    usage: [
      { 
        title: "Dermatological Purification Protocol", 
        icon: "fas fa-allergies", 
        text: "Take 10g each morning with 500ml warm water on empty stomach for 21-day intensive detoxification cycle." 
      },
      { 
        title: "Hyperpigmentation Management Therapy", 
        icon: "fas fa-palette", 
        text: "Consume 5g twice daily combined with topical applications for melasma and post-acne discoloration." 
      },
      { 
        title: "Seasonal Detoxification Regimen", 
        icon: "fas fa-recycle", 
        text: "Use during seasonal transitions to clear accumulated metabolic waste and environmental toxins." 
      }
    ],
    nutritionDetails: [
      { label: "Neem-Ushba Complex", value: "High Potency Blend", icon: "fas fa-leaf" },
      { label: "Additive Profile", value: "100% Natural", icon: "fas fa-certificate" },
      { label: "Melanogenesis Modulators", value: "Tyrosinase Inhibition", icon: "fas fa-atom" },
      { label: "Hepatic Phase II Support", value: "Glucuronidation", icon: "fas fa-filter" },
      { label: "Antimicrobial Phytochemicals", value: "Broad Spectrum", icon: "fas fa-shield-virus" }
    ]
  },
  {
    id: 112,
    sku: "MJN-NAN-112",
    name: "Majun Nankhwah",
    brand: "UNANI HERITAGE",
    slug: "majun-nankhwah",
    category: "Majun",
    form: "Paste",
    tags: ["digestion", "stomach-pain", "appetite", "carminative", "prokinetic"],
    unitType: "g",
    mrpPerUnit: 1.20,
    discountPercent: 20,
    weightOptions: [125, 250, 500],
    defaultWeight: 250,
    stock: 45,
    inStock: true,
    rating: 4.6,
    ratingCount: 90,
    isBestSeller: false,
    gallery: ["/images/majun-nankhwah.jpg"],
    description: "Trachyspermum ammi and Cuminum cyminum dominated formulation specifically engineered for 'Zof-e-Hazm' (digestive weakness) and 'Riyah' (intestinal gas). This carminative-prokinetic majun enhances gastric phase III migrating motor complex while modulating intestinal microbiota through thymol-cuminaldehyde synergy. Its rapid action on functional dyspepsia and postprandial discomfort makes it ideal for immediate digestive rescue.",
    benefits: [
      "Enhances Gastric Phase III Migrating Motor Complex Activity",
      "Increases Appetite Through Ghrelin Pathway Modulation",
      "Relieves Intestinal Flatulence & Abdominal Distension",
      "Stops Gastrointestinal Spasms & Functional Cramping",
      "Reduces Postprandial Bloating & Early Satiety"
    ],
    usage: [
      { 
        title: "Immediate Digestive Rescue Protocol", 
        icon: "fas fa-first-aid", 
        text: "Take 5g immediately after heavy or problematic meals with 250ml warm water for rapid relief." 
      },
      { 
        title: "Appetite Enhancement Therapy", 
        icon: "fas fa-utensils", 
        text: "Consume 5g 30 minutes before meals for individuals with diminished appetite or early satiety." 
      },
      { 
        title: "Functional Dyspepsia Management", 
        icon: "fas fa-stomach", 
        text: "Use regularly for functional gastrointestinal disorders characterized by bloating and discomfort." 
      }
    ],
    nutritionDetails: [
      { label: "Ajwain-Cumin Synergy", value: "15% Active", icon: "fas fa-pepper-hot" },
      { label: "Carbohydrate Matrix", value: "12g Energy", icon: "fas fa-bolt" },
      { label: "Thymol-Cuminaldehyde", value: "Carminative Complex", icon: "fas fa-atom" },
      { label: "Prokinetic Compounds", value: "Motilin Analogues", icon: "fas fa-cogs" },
      { label: "Microbiota Modulators", value: "Prebiotic Action", icon: "fas fa-bacteria" }
    ]
  },
  {
    id: 113,
    sku: "MJN-KUN-113",
    name: "Majun Kundur",
    brand: "UNANI HERITAGE",
    slug: "majun-kundur",
    category: "Majun",
    form: "Paste",
    tags: ["bladder-control", "kidney", "memory", "neuro-urological", "nootropic"],
    unitType: "g",
    mrpPerUnit: 1.52,
    discountPercent: 24,
    weightOptions: [125, 250, 500],
    defaultWeight: 250,
    stock: 30,
    inStock: true,
    rating: 4.4,
    ratingCount: 42,
    isBestSeller: false,
    gallery: ["/images/majun-kundur.jpg"],
    description: "Boswellia serrata-based formulation addressing 'Salas-ul-Baul' (urinary incontinence) and 'Zof-e-Hifz' (memory weakness) through unique neuro-urological pathways. This specialized majun modulates detrusor muscle hyperactivity while enhancing hippocampal cholinergic transmission through boswellic acid-acetylcholine synergy. Its dual action on micturition control and cognitive function represents sophisticated Unani neuro-urological integration.",
    benefits: [
      "Modulates Detrusor Muscle Hyperactivity & Bladder Capacity",
      "Enhances Renal Function & Nephron Protection",
      "Improves Memory Consolidation & Hippocampal Function",
      "Relieves Nocturnal Enuresis & Urge Incontinence",
      "Enhances Concentration & Information Processing Speed"
    ],
    usage: [
      { 
        title: "Neuro-Urological Support Protocol", 
        icon: "fas fa-brain", 
        text: "Take 5g twice daily with warm milk for comprehensive bladder control and cognitive enhancement." 
      },
      { 
        title: "Pediatric Enuresis Management", 
        icon: "fas fa-baby", 
        text: "Administer 3g at bedtime for children with nocturnal enuresis under professional supervision." 
      },
      { 
        title: "Geriatric Cognitive-Bladder Support", 
        icon: "fas fa-user-md", 
        text: "Use in elderly populations for combined age-related bladder dysfunction and cognitive support." 
      }
    ],
    nutritionDetails: [
      { label: "Boswellic Acids", value: "20% Standardized", icon: "fas fa-flask" },
      { label: "Essential Oil Matrix", value: "Trace Volatiles", icon: "fas fa-oil-can" },
      { label: "Cholinergic Enhancers", value: "Acetylcholine Support", icon: "fas fa-brain" },
      { label: "Detrusor Modulators", value: "Muscarinic Regulation", icon: "fas fa-cogs" },
      { label: "Renal Protective Compounds", value: "Nephron Support", icon: "fas fa-tint" }
    ]
  },
  {
    id: 114,
    sku: "MJN-JIR-114",
    name: "Majun Jiryan Khas",
    brand: "UNANI HERITAGE",
    slug: "majun-jiryan",
    category: "Majun",
    form: "Paste",
    tags: ["vitality", "men-health", "stamina", "anabolic", "endurance"],
    unitType: "g",
    mrpPerUnit: 2.40,
    discountPercent: 20,
    weightOptions: [125, 250, 500],
    defaultWeight: 250,
    stock: 20,
    inStock: true,
    rating: 4.7,
    ratingCount: 105,
    isBestSeller: false,
    gallery: ["/images/majun-jiryan.jpg"],
    description: "Mineral-anabolic formulation specifically engineered for 'Susti' (lethargy) and 'Zof-e-Jism' (bodily weakness) in male physiology. This high-potency majun enhances mitochondrial cristae density and testosterone precursor availability through unique mineral-herbal synergy. Its comprehensive approach addresses both physical stamina and muscular recovery through enhanced oxygen utilization and protein synthesis pathways.",
    benefits: [
      "Enhances Mitochondrial Cristae Density & ATP Production",
      "Promotes Muscle Protein Synthesis & Recovery Acceleration",
      "Boosts Aerobic Capacity & Oxygen Utilization Efficiency",
      "Supports General Health Through Comprehensive Mineral Delivery",
      "High Bioavailability Formulation for Maximum Absorption"
    ],
    usage: [
      { 
        title: "Athletic Performance Protocol", 
        icon: "fas fa-running", 
        text: "Take 10g with warm milk at night for enhanced recovery and next-day performance optimization." 
      },
      { 
        title: "Convalescent Strength Restoration", 
        icon: "fas fa-user-md", 
        text: "Use during post-illness or surgical recovery for accelerated muscular and systemic strength restoration." 
      },
      { 
        title: "Occupational Endurance Support", 
        icon: "fas fa-briefcase", 
        text: "Consume regularly for physically demanding occupations requiring sustained energy output." 
      }
    ],
    nutritionDetails: [
      { label: "Energy Density", value: "55 kcal Metabolic", icon: "fas fa-bolt" },
      { label: "Mineral Spectrum", value: "Complete Profile", icon: "fas fa-gem" },
      { label: "Anabolic Precursors", value: "Testosterone Support", icon: "fas fa-dumbbell" },
      { label: "Mitochondrial Enhancers", value: "Cristae Density", icon: "fas fa-atom" },
      { label: "Oxygen Utilization", value: "Enhanced VO2 Max", icon: "fas fa-wind" }
    ]
  },
  {
    id: 115,
    sku: "MJN-REH-115",
    name: "Majun Muqawwi-e-Reham",
    brand: "UNANI HERITAGE",
    slug: "majun-reham",
    category: "Majun",
    form: "Paste",
    tags: ["women-health", "uterine-health", "tonic", "gynecological", "rejuvenative"],
    unitType: "g",
    mrpPerUnit: 1.80,
    discountPercent: 22,
    weightOptions: [125, 250, 500],
    defaultWeight: 250,
    stock: 25,
    inStock: true,
    rating: 4.5,
    ratingCount: 62,
    isBestSeller: false,
    gallery: ["/images/majun-reham.jpg"],
    description: "Specialized uterine rejuvenation formulation focusing on 'Taqwiyat-e-Rahim' (uterine strengthening) and 'Taleef-e-Reham' (uterine tissue integrity). This expert-formulated majun enhances endometrial receptivity and myometrial tone through unique phyto-compound complexes while addressing pelvic congestion and dysmenorrhea through prostaglandin pathway modulation.",
    benefits: [
      "Comprehensive Uterine Rejuvenation & Tissue Integrity Enhancement",
      "Supports Internal Reproductive Health & Hormonal Balance",
      "Relieves Pelvic Congestion & Dysmenorrheal Pain",
      "Balances Female Neuroendocrine System & Humoral Equilibrium",
      "Expert Traditional Formulation with Modern Applicability"
    ],
    usage: [
      { 
        title: "Uterine Tonic Protocol", 
        icon: "fas fa-female", 
        text: "Take 5g each morning with warm milk during follicular phase for uterine health optimization." 
      },
      { 
        title: "Menstrual Comfort Therapy", 
        icon: "fas fa-hand-holding-heart", 
        text: "Consume 5g twice daily during menstrual cycle for dysmenorrhea and pelvic discomfort relief." 
      },
      { 
        title: "Reproductive Health Maintenance", 
        icon: "fas fa-user-md", 
        text: "Use regularly for women with history of uterine conditions or seeking preventive reproductive care." 
      }
    ],
    nutritionDetails: [
      { label: "Bioavailable Iron", value: "Hematological Support", icon: "fas fa-atom" },
      { label: "Herbal Integrity", value: "100% Botanical", icon: "fas fa-leaf" },
      { label: "Uterotrophic Compounds", value: "Selective Action", icon: "fas fa-flask" },
      { label: "Prostaglandin Modulators", value: "PGF2α Regulation", icon: "fas fa-atom" },
      { label: "Pelvic Decongestants", value: "Venotonic Action", icon: "fas fa-tint" }
    ]
  },
  {
    id: 116,
    sku: "MJN-AZA-116",
    name: "Majun Azaraqi",
    brand: "UNANI HERITAGE",
    slug: "majun-azaraqi",
    category: "Majun",
    form: "Paste",
    tags: ["nerve-pain", "recovery-support", "joints", "neuropathic", "analgesic"],
    unitType: "g",
    mrpPerUnit: 1.68,
    discountPercent: 21,
    weightOptions: [125, 250, 500],
    defaultWeight: 250,
    stock: 15,
    inStock: true,
    rating: 4.6,
    ratingCount: 58,
    isBestSeller: false,
    gallery: ["/images/majun-azaraqi.jpg"],
    description: "Specialized neuropathic analgesic formulation containing unique alkaloid complexes for 'Waja-ul-Asab' (nerve pain) and 'Irq-un-Nasa' (sciatica). This potent majun modulates voltage-gated sodium channels and TRPV1 receptors while enhancing nerve conduction velocity through myelin sheath support. Its comprehensive approach addresses both peripheral neuropathies and radicular pain through multiple pharmacological pathways.",
    benefits: [
      "Modulates Voltage-Gated Sodium Channels for Neuropathic Pain",
      "Provides Comprehensive Sciatica Relief & Radicular Pain Management",
      "Enhances Neural Recovery Through Myelin Sheath Support",
      "Treats Articular Stiffness & Inflammatory Joint Conditions",
      "Strengthens Brain-Nerve Communication Pathways"
    ],
    usage: [
      { 
        title: "Neuropathic Pain Management Protocol", 
        icon: "fas fa-brain", 
        text: "Take 3-5g with warm water after meals for diabetic neuropathy or post-herpetic neuralgia management." 
      },
      { 
        title: "Sciatica Relief Therapy", 
        icon: "fas fa-hands-helping", 
        text: "Consume 5g twice daily combined with topical applications for lumbar radiculopathy management." 
      },
      { 
        title: "Post-Surgical Neural Recovery", 
        icon: "fas fa-user-md", 
        text: "Use following surgeries with neural involvement to accelerate nerve regeneration and function restoration." 
      }
    ],
    nutritionDetails: [
      { label: "Honey Therapeutic Base", value: "70% Bioenhancer", icon: "fas fa-honey-pot" },
      { label: "Processed Herbal Extracts", value: "5% Concentrated", icon: "fas fa-flask" },
      { label: "Sodium Channel Modulators", value: "Nav1.7 Specific", icon: "fas fa-atom" },
      { label: "Myelin Support Compounds", value: "Schwann Cell Support", icon: "fas fa-brain" },
      { label: "TRPV1 Modulators", value: "Capsaicin Analogues", icon: "fas fa-pepper-hot" }
    ]
  },
  {
    id: 117,
    sku: "MJN-JAL-117",
    name: "Majun Jalali",
    brand: "UNANI HERITAGE",
    slug: "majun-jalali",
    category: "Majun",
    form: "Paste",
    tags: ["vitality", "energy", "men-health", "ergogenic", "neuroendocrine"],
    unitType: "g",
    mrpPerUnit: 2.80,
    discountPercent: 21,
    weightOptions: [125, 250, 500],
    defaultWeight: 250,
    stock: 18,
    inStock: true,
    rating: 4.8,
    ratingCount: 115,
    isBestSeller: false,
    gallery: ["/images/majun-jalali.jpg"],
    description: "High-potency ergogenic formulation ('Jalali' denoting majestic potency) specifically engineered for extreme physical demands and rapid stamina recovery. This majun enhances phosphocreatine resynthesis and lactate clearance while supporting neuroendocrine adaptation to stress through hypothalamic-pituitary-adrenal axis modulation. Its comprehensive approach addresses both immediate energy needs and long-term performance adaptation.",
    benefits: [
      "Enhances Phosphocreatine Resynthesis & ATP-CP System Efficiency",
      "Accelerates Lactate Clearance & Metabolic Recovery",
      "Supports Muscle Vitality & Contractile Protein Integrity",
      "Modulates Neuroendocrine Response to Physical Stress",
      "Promotes General Wellness Through Systemic Optimization"
    ],
    usage: [
      { 
        title: "High-Intensity Performance Protocol", 
        icon: "fas fa-tachometer-alt", 
        text: "Take 5g with milk 60 minutes before high-intensity training or competitive events." 
      },
      { 
        title: "Recovery Acceleration Therapy", 
        icon: "fas fa-running", 
        text: "Consume 5g immediately post-training to enhance lactate clearance and muscle glycogen restoration." 
      },
      { 
        title: "Occupational Energy Support", 
        icon: "fas fa-briefcase", 
        text: "Use for physically demanding occupations requiring sustained peak performance throughout day." 
      }
    ],
    nutritionDetails: [
      { label: "Energy Matrix", value: "60 kcal Metabolic", icon: "fas fa-bolt" },
      { label: "Carbohydrate Profile", value: "15g Complex", icon: "fas fa-weight" },
      { label: "Phosphagen Support", value: "Creatine Analogues", icon: "fas fa-dumbbell" },
      { label: "Lactate Modulators", value: "MCT Transport", icon: "fas fa-atom" },
      { label: "HPA Axis Support", value: "Adaptogenic", icon: "fas fa-brain" }
    ]
  },
  {
    id: 118,
    sku: "MJN-MOC-118",
    name: "Majun Mochras",
    brand: "UNANI HERITAGE",
    slug: "majun-mochras",
    category: "Majun",
    form: "Paste",
    tags: ["women-health", "backache", "calcium", "osteogenic", "structural"],
    unitType: "g",
    mrpPerUnit: 1.60,
    discountPercent: 23,
    weightOptions: [125, 250, 500],
    defaultWeight: 250,
    stock: 22,
    inStock: true,
    rating: 4.5,
    ratingCount: 68,
    isBestSeller: false,
    gallery: ["/images/majun-mochras.jpg"],
    description: "Salmalia malabarica gum-based formulation specifically targeting 'Zof-uz-Zahr' (back weakness) in female physiology through exceptional calcium-mucilage synergy. This traditional majun enhances vertebral bone mineral density while providing pelvic structural support through unique polysaccharide-mineral complexes. Its comprehensive approach addresses both osteogenic support and connective tissue integrity.",
    benefits: [
      "Enhances Vertebral Bone Mineral Density & Structural Integrity",
      "Supports Postpartum Recovery & Pelvic Floor Rehabilitation",
      "Provides High Bioavailable Calcium for Skeletal Health",
      "Relieves Musculoskeletal Weakness & Fatigue",
      "Traditional Formulation with Proven Historical Efficacy"
    ],
    usage: [
      { 
        title: "Structural Support Protocol", 
        icon: "fas fa-bone", 
        text: "Take 10g each morning with warm milk fortified with almonds for comprehensive skeletal support." 
      },
      { 
        title: "Postpartum Recovery Therapy", 
        icon: "fas fa-baby", 
        text: "Use following childbirth to restore calcium reserves and musculoskeletal integrity." 
      },
      { 
        title: "Osteopenic Support Regimen", 
        icon: "fas fa-wheelchair", 
        text: "Consume regularly for individuals with low bone density or familial osteoporosis risk." 
      }
    ],
    nutritionDetails: [
      { label: "Bioavailable Calcium", value: "Hydroxyapatite Support", icon: "fas fa-bone" },
      { label: "Salmalia Gum", value: "15% Mucilaginous", icon: "fas fa-seedling" },
      { label: "Polysaccharide-Mineral", value: "Synergistic Complex", icon: "fas fa-atom" },
      { label: "Connective Tissue Support", value: "Collagen Synthesis", icon: "fas fa-dna" },
      { label: "Traditional Potency", value: "Proven Formulation", icon: "fas fa-history" }
    ]
  },
  {
    id: 119,
    sku: "MJN-MAD-119",
    name: "Majun Muqawwi-e-Madah",
    brand: "UNANI HERITAGE",
    slug: "majun-madah",
    category: "Majun",
    form: "Paste",
    tags: ["digestion", "stomach-tonic", "gastritis", "gastroprotective", "acid-regulation"],
    unitType: "g",
    mrpPerUnit: 1.28,
    discountPercent: 19,
    weightOptions: [125, 250, 500],
    defaultWeight: 250,
    stock: 40,
    inStock: true,
    rating: 4.7,
    ratingCount: 92,
    isBestSeller: false,
    gallery: ["/images/majun-madah.jpg"],
    description: "Comprehensive gastric tonic formulation specifically engineered for 'Zof-e-Meda' (gastric weakness) and 'Hurqat-e-Meda' (gastric acidity). This majun enhances gastric mucosal barrier function through prostaglandin E2 stimulation while modulating acid secretion through histamine H2 receptor regulation. Its multi-mechanism approach addresses both functional dyspepsia and inflammatory gastric conditions.",
    benefits: [
      "Enhances Gastric Mucosal Barrier Function & Protection",
      "Neutralizes Excess Gastric Acidity & Reflux Symptoms",
      "Heals Gastric Mucosal Erosions & Inflammatory Damage",
      "Prevents Postprandial Bloating & Abdominal Distension",
      "Improves Overall Digestive Efficiency & Nutrient Assimilation"
    ],
    usage: [
      { 
        title: "Gastric Health Protocol", 
        icon: "fas fa-stomach", 
        text: "Take 5g 30 minutes before meals with warm water for comprehensive gastric protection and function." 
      },
      { 
        title: "Acid Regulation Therapy", 
        icon: "fas fa-fire-extinguisher", 
        text: "Consume 5g at onset of acid reflux symptoms or before known trigger foods." 
      },
      { 
        title: "Gastritis Management", 
        icon: "fas fa-user-md", 
        text: "Use regularly for chronic gastritis or gastric ulcer management under professional guidance." 
      }
    ],
    nutritionDetails: [
      { label: "Carbohydrate Base", value: "14g Energy Source", icon: "fas fa-bolt" },
      { label: "Dietary Fiber", value: "Trace Mucilaginous", icon: "fas fa-seedling" },
      { label: "Prostaglandin Stimulators", value: "PGE2 Enhancement", icon: "fas fa-atom" },
      { label: "Histamine Modulators", value: "H2 Receptor Regulation", icon: "fas fa-capsules" },
      { label: "Mucosal Protectants", value: "Multiple Compounds", icon: "fas fa-shield-alt" }
    ]
  },
  {
    id: 120,
    sku: "MJN-NAJ-120",
    name: "Majun Najah",
    brand: "UNANI HERITAGE",
    slug: "majun-najah",
    category: "Majun",
    form: "Paste",
    tags: ["mental-health", "nervous-system", "anxiety", "neurocalm", "adaptogenic"],
    unitType: "g",
    mrpPerUnit: 1.80,
    discountPercent: 24,
    weightOptions: [125, 250, 500],
    defaultWeight: 250,
    stock: 20,
    inStock: true,
    rating: 4.6,
    ratingCount: 80,
    isBestSeller: false,
    gallery: ["/images/majun-najah.jpg"],
    description: "Borago officinalis and Lavandula angustifolia based neuro-calming formulation specifically targeting 'Inqilab-e-Mizaj' (humoral imbalance) manifesting as nervous agitation. This specialized majun modulates GABA receptor sensitivity while reducing hypothalamic-pituitary-adrenal axis hyperactivity through unique terpene-phenol complexes. Its comprehensive approach addresses both acute anxiety states and chronic nervous system dysregulation.",
    benefits: [
      "Calms Nervous System Hyperactivity & Agitation States",
      "Relieves Generalized Anxiety & Stress-Related Symptoms",
      "Enhances Sleep Architecture & Restorative Sleep Quality",
      "Promotes Mental Clarity & Cognitive Performance",
      "Soothes Overactive Mind & Emotional Hyperreactivity"
    ],
    usage: [
      { 
        title: "Anxiety Management Protocol", 
        icon: "fas fa-brain", 
        text: "Take 5g at bedtime with warm milk containing nutmeg for enhanced sleep and next-day calm." 
      },
      { 
        title: "Stress Resilience Therapy", 
        icon: "fas fa-balance-scale", 
        text: "Consume 5g twice daily during high-stress periods or demanding life transitions." 
      },
      { 
        title: "Cognitive-Emotional Balance", 
        icon: "fas fa-head-side-virus", 
        text: "Use for individuals with overactive mind or emotional lability seeking neurochemical balance." 
      }
    ],
    nutritionDetails: [
      { label: "Herbal Extract Matrix", value: "20% Standardized", icon: "fas fa-leaf" },
      { label: "Sugar Therapeutic Base", value: "60% Preservation", icon: "fas fa-cube" },
      { label: "GABA Modulators", value: "Receptor Sensitization", icon: "fas fa-atom" },
      { label: "HPA Axis Modulators", value: "Cortisol Regulation", icon: "fas fa-brain" },
      { label: "Neurocalm Terpenes", value: "Linalool Complex", icon: "fas fa-spa" }
    ]
  }
];