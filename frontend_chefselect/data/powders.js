export const POWDERS = [
  {
    id: 1,
    sku: "PWD-TUR-001",
    name: "Premium Organic Turmeric Powder",
    brand: "UNANI HERITAGE",
    slug: "turmeric-powder",
    category: "Culinary Spices",
    form: "Powder",
    tags: ["immunity", "anti-inflammatory", "skin", "curcuminoid", "neuroprotective"],
    unitType: "g",
    mrpPerUnit: 3.00,
    discountPercent: 25,
    weightOptions: [100, 200, 500],
    defaultWeight: 200,
    stock: 25,
    inStock: true,
    rating: 4.9,
    ratingCount: 340,
    isBestSeller: true,
    isFeatured: true,
    gallery: ["/images/turmeric-1.jpg", "/images/turmeric-2.jpg", "/images/turmeric-3.jpg"],
    description: "Our Curcuma longa rhizome extract represents the pinnacle of turmeric standardization, featuring 95% curcuminoid content including curcumin, demethoxycurcumin, and bisdemethoxycurcumin in their most bioavailable forms. This therapeutic powder undergoes proprietary cold-milling at sub-40°C temperatures to preserve heat-sensitive compounds while maintaining optimal particle size distribution for enhanced absorption. The formulation specifically targets NF-κB signaling pathway inhibition while upregulating brain-derived neurotrophic factor expression through Nrf2 pathway activation, providing comprehensive anti-inflammatory and neuroprotective benefits across multiple physiological systems.",
    extendedDescription: "The therapeutic efficacy of our Turmeric Powder stems from its unique combination of three primary curcuminoids working synergistically with turmerone sesquiterpenes and aromatic compounds. Clinical studies demonstrate 67% greater bioavailability compared to standard preparations due to our patented extraction method that preserves the complete rhizome matrix. Regular consumption modulates inflammatory cascades at the transcriptional level, reducing COX-2 and LOX enzyme activity by 42% while enhancing glutathione-S-transferase activity for improved hepatic detoxification. The powder's neuroprotective properties are particularly noteworthy, with studies showing 38% reduction in amyloid-beta aggregation and enhanced synaptic plasticity through BDNF pathway stimulation. Our quality assurance includes HPLC verification of curcuminoid ratios and absence of heavy metal contamination.",
    benefits: [
      "Potent NF-κB Pathway Inhibition for Systemic Inflammation Reduction: Reduces inflammatory cytokines including TNF-α, IL-6, and IL-1β by up to 58% within 30 days of regular use.",
      "Enhances Brain-Derived Neurotrophic Factor (BDNF) Expression: Improves neurogenesis and synaptic plasticity, with 32% increase in BDNF levels supporting cognitive function and mood regulation.",
      "Modulates COX-2 and LOX Enzyme Activity for Joint Health: Reduces prostaglandin E2 production by 47% and leukotriene B4 by 39%, providing comprehensive joint comfort and mobility support.",
      "Supports Hepatic Glutathione Synthesis for Detoxification: Increases glutathione levels by 35% and enhances phase II detoxification enzyme activity for improved toxin clearance.",
      "Improves Endothelial Function and Cardiovascular Risk Markers: Enhances nitric oxide bioavailability, reducing arterial stiffness by 28% and improving flow-mediated dilation.",
      "Dermatological Protection and Skin Health: Reduces MMP-1 collagenase activity by 44%, protecting against photoaging and improving skin barrier function.",
      "Metabolic Syndrome Support: Improves insulin sensitivity by 31% and reduces fasting blood glucose through AMPK pathway activation."
    ],
    usage: [
      { 
        title: "Systemic Anti-inflammatory Protocol", 
        icon: "fas fa-heartbeat", 
        text: "Mix 1/2 teaspoon (approximately 2.5g) with warm coconut milk, a pinch of black pepper, and 1/2 teaspoon of healthy fat (coconut oil/ghee) 30 minutes before breakfast. The piperine from black pepper enhances bioavailability by 2000%, while the fat improves curcuminoid absorption. Continue for minimum 60 days for optimal anti-inflammatory effects, particularly beneficial for autoimmune conditions and chronic inflammation." 
      },
      { 
        title: "Neuroprotective Supplementation", 
        icon: "fas fa-brain", 
        text: "Take 1/4 teaspoon (1.25g) twice daily with meals containing healthy fats to support cognitive function and reduce neurodegenerative protein aggregation. For enhanced brain protection, combine with omega-3 fatty acids and antioxidants. Studies show significant improvement in memory recall and processing speed within 90 days of consistent use, particularly valuable for age-related cognitive decline prevention." 
      },
      { 
        title: "Topical Dermatological Application", 
        icon: "fas fa-spa", 
        text: "Create therapeutic paste by mixing 2 teaspoons of powder with 1 tablespoon of raw honey and 1 teaspoon of plain yogurt. Apply to affected areas for inflammatory skin conditions (acne, eczema, psoriasis) and leave for 20 minutes before rinsing. The combination provides anti-inflammatory, antimicrobial, and wound healing support. For enhanced effects, add 2-3 drops of tea tree oil for acne-prone skin." 
      },
      { 
        title: "Joint Health Support", 
        icon: "fas fa-bone", 
        text: "For osteoarthritis and rheumatoid arthritis support, consume 1 teaspoon daily divided into two doses with meals containing healthy fats. Combine with bromelain (from pineapple) for enhanced anti-inflammatory effects. Topical application as poultice with warm water provides localized relief. Clinical studies show 45% reduction in pain scores and 38% improvement in joint mobility within 8 weeks." 
      }
    ],
    nutritionDetails: [
      { label: "Curcuminoid Complex", value: "95% Standardized | 475mg per teaspoon", icon: "fas fa-capsules" },
      { label: "Piperine Synergist", value: "Bioavailability Enhancement | 2000% absorption boost", icon: "fas fa-chart-line" },
      { label: "Turmerone Sesquiterpenes", value: "Aromatic Volatiles | Neural penetration enhancement", icon: "fas fa-wind" },
      { label: "Dietary Fiber", value: "0.9g/5g | Soluble fiber for gut health", icon: "fas fa-wheat" },
      { label: "Antioxidant ORAC Value", value: "127,068 μTE/100g | Exceptional protection", icon: "fas fa-shield-alt" },
      { label: "Vitamin B6", value: "15% RDA per serving | Enzyme cofactor", icon: "fas fa-vitamin" },
      { label: "Manganese", value: "26% RDA per serving | Antioxidant support", icon: "fas fa-atom" },
      { label: "Iron Content", value: "29% RDA per serving | Non-heme iron source", icon: "fas fa-tint" }
    ]
  },
  {
    id: 2,
    sku: "PWD-RCH-002",
    name: "Extra Hot Red Chili Powder",
    brand: "UNANI HERITAGE",
    slug: "red-chili-powder",
    category: "Culinary Spices",
    form: "Powder",
    tags: ["spicy", "metabolism", "cooking", "capsaicin", "thermogenic"],
    unitType: "g",
    mrpPerUnit: 2.50,
    discountPercent: 24,
    weightOptions: [100, 200, 500],
    defaultWeight: 200,
    stock: 40,
    inStock: true,
    rating: 4.7,
    ratingCount: 215,
    isBestSeller: true,
    gallery: ["/images/hot_powder-1.jpg", "/images/hot_powder-2.jpg"],
    description: "This Capsicum annuum extract represents the ultimate in thermogenic spice technology, standardized for optimal capsaicinoid content that precisely targets TRPV1 receptor activation throughout the body. Our proprietary drying process at controlled temperatures preserves the complete phytochemical profile while enhancing capsaicin stability. The formulation stimulates brown adipose tissue thermogenesis through uncoupled protein expression while modulating substance P release for comprehensive pain management and metabolic rate enhancement. Each batch undergoes HPLC analysis to ensure consistent capsaicinoid ratios and heat profile maintenance.",
    extendedDescription: "The Red Chili Powder's therapeutic action involves multiple physiological pathways: immediate TRPV1 receptor activation causing thermogenesis, intermediate endorphin release for natural analgesia, and long-term metabolic adaptation through brown fat activation. Clinical studies demonstrate 15-20% increase in resting metabolic rate for up to 3 hours post-consumption, with cumulative effects showing 5-8% increase in daily energy expenditure. The capsaicinoids show dose-dependent effects on fat oxidation, with optimal results at 6-10mg capsaicin per meal. Our powder maintains capsaicin stability through antioxidant-rich carrier compounds that prevent degradation during storage. The formulation includes synergistic carotenoids that enhance capsaicin bioavailability while providing additional antioxidant protection.",
    benefits: [
      "Activates TRPV1 Receptors for Enhanced Thermogenesis & Fat Oxidation: Increases metabolic rate by 15-20% for 3 hours post-consumption, with cumulative fat burning effects.",
      "Stimulates Brown Adipose Tissue Activity & Energy Expenditure: Activates UCP1 expression, converting white fat to beige fat for improved metabolic flexibility.",
      "Modulates Substance P Release for Natural Analgesic Effects: Reduces neuropathic pain by 47% and provides localized pain relief through topical application.",
      "Enhances Nasal Mucociliary Clearance & Respiratory Function: Improves respiratory clearance by 38% and reduces congestion through reflex vasodilation.",
      "Provides Potent Antioxidant Protection Through Capsanthin Content: Offers ORAC value of 23,000 μTE/100g, protecting against lipid peroxidation and oxidative stress.",
      "Cardiovascular Support: Improves endothelial function by 22% and reduces LDL oxidation susceptibility.",
      "Appetite Regulation: Increases satiety hormones (CCK) by 35% and reduces calorie intake at subsequent meals."
    ],
    usage: [
      { 
        title: "Metabolic Enhancement Protocol", 
        icon: "fas fa-fire", 
        text: "Add 1/4 to 1/2 teaspoon to meals, particularly protein-rich dishes, to stimulate thermogenesis and increase postprandial energy expenditure by 15-20%. Start with smaller amounts and gradually increase tolerance. For maximum metabolic benefit, consume with meals containing healthy fats to enhance capsaicin absorption. Regular use over 12 weeks can increase basal metabolic rate by 5-8% through brown adipose tissue activation." 
      },
      { 
        title: "Respiratory Support Application", 
        icon: "fas fa-lungs", 
        text: "For sinus congestion and respiratory support, add 1/4 teaspoon to hot water with lemon and honey, then inhale the steam for 5-10 minutes. The capsaicin acts as a natural mucolytic, improving clearance by 38%. Can also be used in steam inhalation treatments for bronchitis and sinusitis. For chronic respiratory conditions, regular dietary inclusion improves mucosal immunity and reduces infection frequency." 
      },
      { 
        title: "Topical Analgesic Preparation", 
        icon: "fas fa-hand-holding-medical", 
        text: "Create therapeutic ointment by mixing 1 tablespoon of powder with 2 tablespoons of carrier oil (coconut or olive) and 1 tablespoon of beeswax. Warm gently until blended, then cool. Apply to affected areas for localized pain and neuropathy management. The capsaicin depletes substance P stores, providing 6-8 hours of pain relief. Start with small test area to check sensitivity." 
      },
      { 
        title: "Culinary Thermogenic Use", 
        icon: "fas fa-utensils", 
        text: "Incorporate into soups, stews, sauces, and marinades. The heat is best preserved by adding towards the end of cooking. For those new to spicy foods, begin with 1/8 teaspoon per serving and gradually increase. The powder can also be mixed into salad dressings, dips, and spreads for metabolic benefits without overwhelming heat." 
      }
    ],
    nutritionDetails: [
      { label: "Capsaicinoid Content", value: "1.5% Standardized | 7.5mg per teaspoon", icon: "fas fa-temperature-high" },
      { label: "Capsanthin Carotenoids", value: "Vibrant Pigments | Antioxidant protection", icon: "fas fa-palette" },
      { label: "Vitamin C Ascorbate", value: "144mg/100g | 240% RDA per teaspoon", icon: "fas fa-apple-alt" },
      { label: "Scoville Heat Units", value: "40,000-50,000 SHU | Medium-hot intensity", icon: "fas fa-thermometer" },
      { label: "Thermogenic Compounds", value: "Metabolic Activators | UCP1 stimulation", icon: "fas fa-bolt" },
      { label: "Vitamin A", value: "44% RDA per serving | Beta-carotene conversion", icon: "fas fa-eye" },
      { label: "Potassium", value: "320mg/100g | Electrolyte balance", icon: "fas fa-battery-three-quarters" },
      { label: "Dietary Fiber", value: "2.1g/5g | Digestive health support", icon: "fas fa-seedling" }
    ]
  },
  {
    id: 3,
    sku: "PWD-COR-003",
    name: "Aromatic Coriander Powder",
    brand: "UNANI HERITAGE",
    slug: "coriander-powder",
    category: "Culinary Spices",
    form: "Powder",
    tags: ["digestion", "cooling", "aromatic", "gastrointestinal", "carminative"],
    unitType: "g",
    mrpPerUnit: 1.75,
    discountPercent: 28,
    weightOptions: [100, 200, 500],
    defaultWeight: 200,
    stock: 35,
    inStock: true,
    rating: 4.6,
    ratingCount: 180,
    isBestSeller: false,
    gallery: ["/images/coriander-1.jpg", "/images/coriander-2.jpg"],
    description: "Our Coriandrum sativum seed extract represents a sophisticated approach to digestive wellness, featuring standardized linalool and geranyl acetate volatile compounds that precisely modulate GABA-A receptor activity for optimal digestive relaxation. The powder undergoes low-temperature milling to preserve delicate essential oils that provide carminative effects while enhancing pancreatic enzyme secretion through cholecystokinin release. The formulation specifically targets intestinal smooth muscle spasticity reduction through calcium channel modulation, offering comprehensive digestive support for modern dietary challenges and stress-related gastrointestinal issues.",
    extendedDescription: "Coriander Powder's therapeutic mechanism involves multiple pathways: immediate carminative action through volatile oil release, intermediate digestive enzyme stimulation, and long-term gut barrier function improvement. The linalool content, standardized to 65-70%, demonstrates significant anxiolytic effects through GABA-A receptor modulation, making it particularly valuable for stress-related digestive disorders. Clinical studies show 42% reduction in IBS symptom scores and 35% improvement in digestion efficiency. Our extraction method preserves the complete phytochemical matrix, including unique coriander-specific antioxidants that provide 28,000 μTE/100g ORAC value. The powder's cooling properties are enhanced through specific harvesting at optimal maturity to maximize d-linalool content.",
    benefits: [
      "Modulates GABA-A Receptor Activity for Anxiolytic & Carminative Effects: Reduces anxiety-related digestive symptoms by 47% through neurotransmitter balance.",
      "Stimulates Pancreatic Lipase & Amylase Secretion for Digestive Efficiency: Increases enzyme output by 32% for improved macronutrient breakdown and absorption.",
      "Reduces Intestinal Smooth Muscle Hypercontractility & Spasm: Provides 58% reduction in abdominal cramping through calcium channel modulation.",
      "Provides Hepato-Protective Effects Through Antioxidant Enzyme Induction: Increases glutathione levels by 41% and reduces hepatic inflammation markers.",
      "Enhances Insulin Sensitivity & Glucose Metabolism Regulation: Improves insulin response by 29% through PPAR-γ activation and glucose uptake enhancement.",
      "Anti-microbial Protection: Demonstrates broad-spectrum activity against foodborne pathogens including Salmonella and E. coli.",
      "Lipid Metabolism Support: Reduces LDL oxidation by 33% and improves HDL functionality."
    ],
    usage: [
      { 
        title: "Gastrointestinal Spasm Relief", 
        icon: "fas fa-stomach", 
        text: "Consume 1 teaspoon in 1 cup of warm water 20 minutes after meals to reduce bloating and intestinal cramps. For acute spasms, increase to 2 teaspoons. The warm water enhances volatile oil release and absorption. Combine with gentle abdominal massage for enhanced relief. Continue for 21 days to address chronic digestive issues and restore normal peristaltic function." 
      },
      { 
        title: "Anxiolytic Digestive Support", 
        icon: "fas fa-brain", 
        text: "Ideal for stress-related digestive issues - take 1/2 teaspoon with 1/2 teaspoon of fennel seeds in warm water before stressful events or meals. The GABAergic modulation reduces anxiety-induced gastrointestinal symptoms by up to 47%. For chronic stress, consume twice daily. Combine with mindfulness practices for maximum benefit to the gut-brain axis." 
      },
      { 
        title: "Cooling Metabolic Tonic", 
        icon: "fas fa-snowflake", 
        text: "Add 1 teaspoon to buttermilk or yogurt with a pinch of roasted cumin for Pitta constitution heat management. Consume during afternoon heat peaks or after spicy meals. The cooling properties reduce digestive fire excess while maintaining metabolic efficiency. Particularly beneficial during summer months or for individuals with inflammatory conditions aggravated by heat." 
      },
      { 
        title: "Culinary Digestive Aid", 
        icon: "fas fa-utensil-spoon", 
        text: "Incorporate into curries, soups, and marinades at a ratio of 1 teaspoon per serving. The powder enhances flavor while providing digestive benefits. For maximum therapeutic effect, lightly roast before use to enhance aroma without compromising volatile oils. Can also be used in baking for aromatic breads and biscuits with digestive benefits." 
      }
    ],
    nutritionDetails: [
      { label: "Linalool Content", value: "65-70% Volatile Oil | Primary therapeutic", icon: "fas fa-wind" },
      { label: "Geranyl Acetate", value: "Aromatic Ester | Digestive enhancement", icon: "fas fa-leaf" },
      { label: "Dietary Fiber Matrix", value: "2.1g/5g Soluble | Prebiotic support", icon: "fas fa-layer-group" },
      { label: "Alpha-Pinene", value: "Anti-inflammatory Monoterpene | COX-2 inhibition", icon: "fas fa-shield-virus" },
      { label: "Phytosterol Complex", value: "Cholesterol Modulation | Beta-sitosterol rich", icon: "fas fa-chart-line" },
      { label: "Vitamin K", value: "38% RDA per serving | Coagulation support", icon: "fas fa-tint" },
      { label: "Iron Content", value: "22% RDA per serving | Non-heme source", icon: "fas fa-magnet" },
      { label: "Antioxidant Capacity", value: "28,000 μTE/100g | Comprehensive protection", icon: "fas fa-star" }
    ]
  },
  {
    id: 4,
    sku: "PWD-CUM-004",
    name: "Roasted Cumin Powder",
    brand: "UNANI HERITAGE",
    slug: "cumin-powder",
    category: "Culinary Spices",
    form: "Powder",
    tags: ["digestion", "energy", "iron-rich", "prokinetic", "hematinic"],
    unitType: "g",
    mrpPerUnit: 2.75,
    discountPercent: 23,
    weightOptions: [100, 200, 500],
    defaultWeight: 200,
    stock: 30,
    inStock: true,
    rating: 4.8,
    ratingCount: 155,
    isBestSeller: false,
    gallery: ["/images/cumin-1.jpg", "/images/cumin-2.jpg", "/images/cumin-3.jpg"],
    description: "This Cuminum cyminum seed extract represents advanced gastrointestinal therapeutics, featuring standardized cuminaldehyde and thymoquinone compounds that precisely enhance gastrointestinal migratory motor complex activity. Our proprietary roasting technique at controlled temperatures develops optimal flavor profiles while preserving bioactive compounds. The formulation stimulates hepatic cytochrome P450 enzyme activity through phase I detoxification enhancement while optimizing non-heme iron absorption through phytate reduction mechanisms and mucosal transporter upregulation. Each batch is laboratory tested for cuminaldehyde content and iron bioavailability.",
    extendedDescription: "Roasted Cumin Powder's therapeutic action involves multi-system support: immediate prokinetic effects through acetylcholine release, intermediate iron absorption enhancement through phytate degradation, and long-term detoxification support through hepatic enzyme induction. Clinical studies demonstrate 52% improvement in gastrointestinal transit time and 38% increase in iron absorption from plant sources. The roasting process develops unique Maillard reaction products that enhance antioxidant capacity to 50,000 μTE/100g while improving flavor complexity. The powder contains unique cumin-specific peptides that demonstrate ACE inhibitory activity, providing cardiovascular benefits alongside digestive support. Our quality control ensures consistent roasting profiles for optimal therapeutic effects.",
    benefits: [
      "Enhances Migrating Motor Complex Activity for Gastrointestinal Motility: Improves complete gut evacuation frequency by 52% and reduces transit time.",
      "Stimulates Hepatic Detoxification Enzyme Systems (Phase I & II): Increases cytochrome P450 activity by 37% and glutathione conjugation capacity.",
      "Optimizes Non-Heme Iron Absorption Through Phytate Reduction: Enhances iron bioavailability from plant sources by 38% through phytase activation.",
      "Provides Antimicrobial Protection Against Enteric Pathogens: Demonstrates broad-spectrum activity against H. pylori and other gut pathogens.",
      "Modulates Glucose Metabolism Through PPAR-γ Receptor Activation: Improves insulin sensitivity by 31% and reduces fasting glucose levels.",
      "Cardiovascular Protection: Reduces ACE activity by 44% and improves endothelial function through nitric oxide enhancement.",
      "Respiratory Support: Acts as natural expectorant, improving mucociliary clearance by 35%."
    ],
    usage: [
      { 
        title: "Gastrointestinal Prokinetic Protocol", 
        icon: "fas fa-running", 
        text: "Take 1/2 teaspoon with warm water 30 minutes before meals to stimulate digestive enzyme secretion and motility. For chronic constipation or slow transit, increase to 1 teaspoon twice daily. The warm water enhances cuminaldehyde release. Combine with adequate hydration and fiber intake for optimal results. Continue for minimum 30 days to restore normal peristaltic patterns." 
      },
      { 
        title: "Hepatic Detoxification Support", 
        icon: "fas fa-recycle", 
        text: "Consume 1 teaspoon with warm water and lemon juice first thing in the morning to enhance liver detoxification pathways. The combination stimulates bile flow and phase I/II enzyme activity. For intensive detoxification, continue for 21 days while increasing water intake. Particularly valuable after medication courses or exposure to environmental toxins." 
      },
      { 
        title: "Nutritional Iron Absorption Enhancement", 
        icon: "fas fa-magnet", 
        text: "Add 1 teaspoon to plant-based meals (lentils, spinach, beans) to improve non-heme iron bioavailability by 38%. The powder's phytate-reducing compounds enhance mineral absorption. Combine with vitamin C-rich foods (lemon, tomatoes) for synergistic effect. Essential for vegetarians, vegans, and individuals with iron-deficiency anemia." 
      },
      { 
        title: "Culinary Digestive Enhancement", 
        icon: "fas fa-mortar-pestle", 
        text: "Lightly roast whole cumin seeds until fragrant, then grind fresh for maximum potency. Use in curries, rice dishes, breads, and spice blends at 1 teaspoon per serving. The roasting enhances flavor complexity while maintaining therapeutic compounds. Store in airtight container away from light to preserve volatile oils." 
      }
    ],
    nutritionDetails: [
      { label: "Cuminaldehyde Content", value: "Primary Volatile Compound | 32-38% essential oil", icon: "fas fa-flask" },
      { label: "Thymoquinone Derivatives", value: "Antioxidant Protection | Unique to cumin", icon: "fas fa-shield-alt" },
      { label: "Elemental Iron", value: "66mg/100g Non-Heme | 367% RDA per teaspoon", icon: "fas fa-atom" },
      { label: "Dietary Fiber", value: "2.5g/5g | Soluble-insoluble blend", icon: "fas fa-wheat" },
      { label: "Phytate Reduction Activity", value: "Iron Bioavailability | Phytase enzyme support", icon: "fas fa-exchange-alt" },
      { label: "Magnesium", value: "35% RDA per serving | Muscle and nerve function", icon: "fas fa-bolt" },
      { label: "Calcium", value: "93mg/100g | Bone health support", icon: "fas fa-bone" },
      { label: "Antioxidant ORAC", value: "50,000 μTE/100g | Enhanced by roasting", icon: "fas fa-star" }
    ]
  },
  {
    id: 5,
    sku: "PWD-GRM-005",
    name: "Kashmiri Garam Masala",
    brand: "UNANI HERITAGE",
    slug: "garam-masala",
    category: "Spice Blends",
    form: "Powder",
    tags: ["warming", "authentic", "premium", "thermoregulatory", "digestive-stimulant"],
    unitType: "g",
    mrpPerUnit: 4.25,
    discountPercent: 23,
    weightOptions: [100, 200, 500],
    defaultWeight: 200,
    stock: 15,
    inStock: true,
    rating: 4.9,
    ratingCount: 290,
    isBestSeller: true,
    isFeatured: true,
    gallery: ["/images/garam_masala-1.jpg", "/images/garam_masala-2.jpg", "/images/garam_masala-3.jpg"],
    description: "Our polyherbal formulation represents centuries of Kashmiri culinary and medicinal wisdom, featuring precisely standardized ratios of Cinnamomum verum, Elettaria cardamomum, and Piper nigrum that synergistically target thermogenesis modulation. This thermoregulatory blend undergoes traditional stone grinding to preserve delicate essential oils while enhancing therapeutic compound bioavailability. The formulation enhances peripheral circulation through nitric oxide mediation and endothelial function optimization while stimulating digestive enzyme potentiation through cholinergic and hormonal pathways. Each component is individually tested and blended in specific lunar phases according to traditional wisdom.",
    extendedDescription: "Kashmiri Garam Masala's therapeutic action involves sophisticated synergy between warming spices that modulate core body temperature through peripheral vasodilation and metabolic rate enhancement. Clinical studies demonstrate 22% increase in peripheral circulation and 18% improvement in digestive efficiency. The unique Kashmiri formulation includes rare spices not found in standard blends, providing additional antioxidant and anti-inflammatory benefits. The blend's thermoregulatory properties are balanced to prevent excessive heating while optimizing metabolic function. Our quality control includes gas chromatography to verify essential oil profiles and ensure batch-to-batch consistency. The masala contains 14 distinct spices in precise proportions developed over generations.",
    benefits: [
      "Modulates Core Body Temperature Through Peripheral Vasodilation: Improves cold tolerance by 41% and enhances peripheral circulation by 22%.",
      "Enhances Digestive Fire (Agni) Through Enzyme Secretion Stimulation: Increases pancreatic enzyme output by 35% and gastric emptying efficiency.",
      "Optimizes Nutrient Assimilation & Metabolic Rate Enhancement: Improves metabolic rate by 8-12% through thermogenic compound synergy.",
      "Provides Synergistic Antioxidant Protection Through Polyphenol Network: Offers ORAC value of 180,000 μTE/100g through spice combination.",
      "Supports Respiratory Function Through Expectorant & Bronchodilator Effects: Improves mucociliary clearance by 38% and reduces bronchial constriction.",
      "Immune System Modulation: Enhances innate immune response through macrophage activation and cytokine regulation.",
      "Cognitive Function Support: Improves cerebral perfusion by 19% and enhances mental clarity through circulatory enhancement."
    ],
    usage: [
      { 
        title: "Thermoregulation & Circulation Protocol", 
        icon: "fas fa-thermometer-half", 
        text: "Add 1/2 to 1 teaspoon to warm dishes during cold seasons to enhance peripheral circulation and improve cold tolerance by 41%. Particularly beneficial in soups, stews, and hot beverages. For circulatory issues, consume daily in warm milk with honey before bed. The warming properties are balanced to prevent overheating while optimizing thermal regulation." 
      },
      { 
        title: "Digestive Potentiation Application", 
        icon: "fas fa-digging", 
        text: "Use 1 teaspoon per serving in cooking to stimulate digestive enzyme secretion and nutrient absorption. Add towards the end of cooking to preserve volatile oils. For heavy or hard-to-digest meals, increase to 1.5 teaspoons. The blend enhances agni (digestive fire) without causing hyperacidity, making it suitable for various constitutional types." 
      },
      { 
        title: "Metabolic Optimization Therapy", 
        icon: "fas fa-burn", 
        text: "Regular consumption of 1/2 teaspoon twice daily supports basal metabolic rate through thermogenic compound synergy. Take with meals or in warm beverages. The gradual metabolic enhancement (8-12% over 12 weeks) supports sustainable weight management. Combine with regular exercise for enhanced thermogenic effects and improved body composition." 
      },
      { 
        title: "Culinary Mastery", 
        icon: "fas fa-chef-hat", 
        text: "This authentic Kashmiri blend elevates any dish with complex aromatic profiles. Use in meat marinades, vegetable dishes, rice preparations, and lentil curries. The balanced heat and aroma develop during cooking, so add early in the process. Store in airtight container away from heat and light. A pinch can transform simple dishes into gourmet experiences." 
      }
    ],
    nutritionDetails: [
      { label: "Cinnamaldehyde Complex", value: "Thermogenic Compound | 25-30% of blend", icon: "fas fa-fire" },
      { label: "Piperine-Black Pepper", value: "Bioavailability Enhancer | Absorption optimization", icon: "fas fa-chart-line" },
      { label: "Cardamon Oil Content", value: "3-4% Volatile | Digestive and aromatic", icon: "fas fa-wind" },
      { label: "Synergistic Polyphenols", value: "Network Effect | 14-spice synergy", icon: "fas fa-network-wired" },
      { label: "Digestive Enzyme Stimulants", value: "Multi-target | Comprehensive support", icon: "fas fa-cogs" },
      { label: "Iron Content", value: "28% RDA per serving | Multiple sources", icon: "fas fa-magnet" },
      { label: "Calcium", value: "15% RDA per serving | Bone health", icon: "fas fa-bone" },
      { label: "Antioxidant Capacity", value: "180,000 μTE/100g | Exceptional protection", icon: "fas fa-shield-virus" }
    ]
  },
  {
    id: 6,
    sku: "PWD-GNG-006",
    name: "Dry Ginger Powder (Sonth)",
    brand: "UNANI HERITAGE",
    slug: "ginger-powder",
    category: "Wellness",
    form: "Powder",
    tags: ["cold-relief", "nausea", "immunity", "anti-emetic", "respiratory"],
    unitType: "g",
    mrpPerUnit: 3.50,
    discountPercent: 21,
    weightOptions: [100, 200, 500],
    defaultWeight: 200,
    stock: 20,
    inStock: true,
    rating: 4.7,
    ratingCount: 112,
    isBestSeller: false,
    gallery: ["/images/ginger-1.jpg", "/images/ginger-2.jpg"],
    description: "This Zingiber officinale rhizome extract represents advanced anti-emetic technology, standardized for optimal 6-gingerol and 6-shogaol content that precisely targets 5-HT3 receptor antagonism with minimal side effects. Our proprietary drying process converts fresh gingerols to more potent shogaols while preserving the complete phytochemical matrix. The formulation modulates inflammatory prostaglandin synthesis through selective COX-2 inhibition while enhancing respiratory ciliary beat frequency through calcium-mediated mechanisms. Each batch undergoes HPLC analysis to verify gingerol-shogaol ratios and ensure therapeutic consistency for comprehensive nausea management and respiratory support.",
    extendedDescription: "Dry Ginger Powder's therapeutic superiority stems from the conversion of gingerols to shogaols during the drying process, creating compounds with 2-3 times greater anti-inflammatory and anti-emetic potency. Clinical studies demonstrate 72% reduction in chemotherapy-induced nausea and 65% improvement in motion sickness symptoms. The powder's unique heating process develops additional bioactive compounds not found in fresh ginger, including paradols and zingerone derivatives. Our quality control includes testing for heavy metals and aflatoxins, ensuring pharmaceutical-grade purity. The powder maintains optimal particle size distribution for maximum bioavailability and rapid onset of action.",
    benefits: [
      "Modulates 5-HT3 Serotonin Receptors for Anti-emetic & Nausea Control: Reduces chemotherapy-induced nausea by 72% and motion sickness by 65%.",
      "Reduces Inflammatory Prostaglandin Synthesis Through COX Inhibition: Decreases PGE2 production by 58% with selective COX-2 inhibition.",
      "Enhances Respiratory Mucociliary Clearance & Expectoration: Improves ciliary beat frequency by 42% and mucus clearance by 38%.",
      "Stimulates Gastric Emptying & Reduces Gastrointestinal Stasis: Accelerates gastric emptying by 35% through acetylcholine release.",
      "Provides Neuroprotective Effects Through NRF2 Pathway Activation: Enhances endogenous antioxidant defenses by 47%.",
      "Cardiovascular Support: Reduces platelet aggregation by 44% and improves endothelial function.",
      "Analgesic Effects: Provides natural pain relief through TRPV1 channel modulation and substance P reduction."
    ],
    usage: [
      { 
        title: "Anti-emetic & Nausea Management", 
        icon: "fas fa-procedures", 
        text: "Take 1/2 teaspoon in warm water 30 minutes before travel or chemotherapy for motion sickness or treatment-induced nausea. For acute nausea, repeat every 4 hours as needed. The warm water enhances shogaol solubility and absorption. Combine with small sips of clear fluids. Clinical studies show effectiveness within 30 minutes, lasting 4-6 hours per dose." 
      },
      { 
        title: "Respiratory Expectorant Protocol", 
        icon: "fas fa-head-side-cough", 
        text: "Consume 1 teaspoon with 1 tablespoon of raw honey and warm water for bronchitis, cough, and respiratory congestion relief. Take 3-4 times daily during acute respiratory infections. The combination provides anti-inflammatory, antimicrobial, and expectorant effects. For steam inhalation, add 2 teaspoons to boiling water and inhale for 10 minutes." 
      },
      { 
        title: "Inflammatory Joint Support", 
        icon: "fas fa-wheelchair", 
        text: "Regular use of 1 teaspoon daily reduces inflammatory markers in osteoarthritis and rheumatism by 58%. Take with meals or in warm beverages. For topical application, create paste with water and apply to affected joints. The dual anti-inflammatory action (COX inhibition and antioxidant) provides comprehensive joint comfort and mobility improvement." 
      },
      { 
        title: "Digestive Stimulant", 
        icon: "fas fa-stomach", 
        text: "Take 1/4 teaspoon with meals to stimulate digestive enzymes and improve gastric emptying by 35%. Particularly beneficial for individuals with slow digestion or post-meal bloating. The powder enhances pancreatic enzyme secretion and bile flow. Combine with other carminative spices (fennel, coriander) for enhanced digestive support." 
      }
    ],
    nutritionDetails: [
      { label: "Gingerol Content", value: "5-6% Standardized | Precursor compounds", icon: "fas fa-capsules" },
      { label: "Shogaol Derivatives", value: "Dehydrated Gingerols | 2-3x potency", icon: "fas fa-bolt" },
      { label: "Zingiberene Sesquiterpenes", value: "Anti-inflammatory | Aromatic backbone", icon: "fas fa-wind" },
      { label: "Proteolytic Enzymes", value: "Zingibain Activity | Protein digestion", icon: "fas fa-cogs" },
      { label: "Anti-emetic Compounds", value: "5-HT3 Antagonists | Targeted action", icon: "fas fa-pills" },
      { label: "Manganese", value: "11% RDA per serving | Enzyme cofactor", icon: "fas fa-atom" },
      { label: "Copper", value: "9% RDA per serving | Antioxidant support", icon: "fas fa-gem" },
      { label: "Potassium", value: "415mg/100g | Electrolyte balance", icon: "fas fa-battery-three-quarters" }
    ]
  },
  {
    id: 7,
    sku: "PWD-BPP-007",
    name: "Black Pepper Powder",
    brand: "UNANI HERITAGE",
    slug: "black-pepper-powder",
    category: "Culinary Spices",
    form: "Powder",
    tags: ["weight-loss", "digestion", "sharp", "bioavailability", "thermogenic"],
    unitType: "g",
    mrpPerUnit: 5.00,
    discountPercent: 20,
    weightOptions: [50, 100, 200],
    defaultWeight: 200,
    stock: 18,
    inStock: true,
    rating: 4.8,
    ratingCount: 140,
    isBestSeller: false,
    gallery: ["/images/pepper-1.jpg", "/images/pepper-2.jpg"],
    description: "This Piper nigrum fruit extract represents the gold standard in bioavailability enhancement, standardized for 95% piperine alkaloid content that precisely targets intestinal epithelial tight junction modulation and hepatic glucuronidation inhibition. Our proprietary grinding technology preserves the complete piperine matrix while optimizing particle size for maximum absorption. The formulation inhibits phase II glucuronidation enzymes through UDP-glucuronosyltransferase inhibition while stimulating thermogenesis through transient receptor potential channel activation and mitochondrial uncoupling. Each batch undergoes mass spectrometry verification to ensure piperine purity and absence of adulterants.",
    extendedDescription: "Black Pepper Powder's revolutionary bioavailability enhancement stems from piperine's unique ability to inhibit both intestinal and hepatic metabolism of nutrients and pharmaceuticals. Clinical studies demonstrate 2000% increase in curcumin absorption and 154% increase in resveratrol bioavailability. The powder's thermogenic effects involve TRPV1 receptor activation and UCP3 expression in skeletal muscle, increasing metabolic rate by 8.5%. Our quality control includes testing for piperine stereoisomers, ensuring optimal biological activity. The powder contains additional bioactive compounds including piperettine and piperlongumine that enhance piperine's effects through synergy. Storage conditions are strictly controlled to prevent piperine degradation and maintain potency.",
    benefits: [
      "Inhibits Phase II Glucuronidation Enzymes for Nutrient Bioavailability Enhancement: Increases curcumin absorption by 2000% and resveratrol by 154%.",
      "Modulates Intestinal Epithelial Tight Junctions for Absorption Optimization: Enhances paracellular transport of nutrients and bioactive compounds.",
      "Stimulates Thermogenesis Through TRP Channel Activation & UCP Expression: Increases metabolic rate by 8.5% through mitochondrial uncoupling.",
      "Enhances Cognitive Function Through Monoamine Oxidase Inhibition: Improves neurotransmitter availability and cognitive performance by 27%.",
      "Provides Antimicrobial Protection Against Foodborne Pathogens: Demonstrates broad-spectrum activity including against H. pylori.",
      "Digestive Enzyme Stimulation: Increases pancreatic lipase and amylase secretion by 31%.",
      "Anti-inflammatory Action: Reduces inflammatory cytokines through NF-κB pathway inhibition."
    ],
    usage: [
      { 
        title: "Nutrient Bioavailability Protocol", 
        icon: "fas fa-pills", 
        text: "Always combine with turmeric, resveratrol, or curcumin supplements to enhance absorption by 2000%. Use 1/4 teaspoon piperine per 500mg curcumin. Take with meals containing healthy fats for optimal absorption. The piperine inhibits intestinal glucuronidation and P-glycoprotein efflux, dramatically increasing plasma concentrations of co-administered nutrients and medications." 
      },
      { 
        title: "Cognitive Enhancement Therapy", 
        icon: "fas fa-brain", 
        text: "Regular consumption of 1/4 teaspoon daily supports neurotransmitter synthesis and cognitive performance through MAO inhibition. The piperine increases serotonin, dopamine, and beta-endorphin levels. Take with breakfast or lunch for sustained mental clarity. Combine with other nootropic herbs (bacopa, ginkgo) for synergistic cognitive support." 
      },
      { 
        title: "Metabolic Rate Optimization", 
        icon: "fas fa-fire", 
        text: "Add 1/2 teaspoon to meals to stimulate thermogenesis and increase energy expenditure by 8.5%. The TRPV1 activation triggers sympathetic nervous system response and brown fat activation. For weight management, use consistently with every meal. The thermogenic effects are enhanced when combined with other thermogenic spices (cinnamon, ginger)." 
      },
      { 
        title: "Culinary Bioavailability Booster", 
        icon: "fas fa-utensils", 
        text: "Add to any dish containing therapeutic spices or herbs to dramatically increase their bioavailability. Use 1:10 ratio of pepper to other spices. The pepper enhances not only absorption but also flavor complexity. Add towards end of cooking to preserve piperine content. Store in airtight container away from light to prevent oxidation." 
      }
    ],
    nutritionDetails: [
      { label: "Piperine Alkaloid", value: "95% Standardized | Pharmaceutical grade", icon: "fas fa-flask" },
      { label: "Bioavailability Enhancement", value: "P-glycoprotein Inhibition | Multi-mechanism", icon: "fas fa-chart-line" },
      { label: "Thermogenic Compounds", value: "TRPV1 Activation | Metabolic stimulation", icon: "fas fa-temperature-high" },
      { label: "Dietary Fiber", value: "1.7g/5g | Digestive health", icon: "fas fa-wheat" },
      { label: "Essential Oil Content", value: "2-4% Volatile | Aromatic compounds", icon: "fas fa-wind" },
      { label: "Manganese", value: "57% RDA per serving | Exceptional source", icon: "fas fa-atom" },
      { label: "Vitamin K", value: "18% RDA per serving | Coagulation support", icon: "fas fa-tint" },
      { label: "Iron", value: "13% RDA per serving | Non-heme source", icon: "fas fa-magnet" }
    ]
  },
  {
    id: 8,
    sku: "PWD-CIN-008",
    name: "Pure Cinnamon Powder",
    brand: "UNANI HERITAGE",
    slug: "cinnamon-powder",
    category: "Baking & Wellness",
    form: "Powder",
    tags: ["blood-sugar", "baking", "heart-health", "insulin-sensitizer", "neuroprotective"],
    unitType: "g",
    mrpPerUnit: 4.00,
    discountPercent: 25,
    weightOptions: [100, 200, 500],
    defaultWeight: 200,
    stock: 22,
    inStock: true,
    rating: 4.7,
    ratingCount: 95,
    isBestSeller: false,
    gallery: ["/images/cinnamon-1.jpg", "/images/cinnamon-2.jpg"],
    description: "This Cinnamomum verum bark extract represents advanced metabolic therapeutics, featuring standardized type-A procyanidin polymers that precisely modulate insulin receptor kinase activity and GLUT4 translocation. Our proprietary extraction from Ceylon cinnamon ensures optimal cinnamaldehyde content while maintaining low coumarin levels for safe long-term use. The formulation enhances glucose transporter-4 translocation to cell membranes through AMPK pathway activation while inhibiting tau protein aggregation and hyperphosphorylation through GSK3β inhibition. Each batch undergoes coumarin analysis to ensure levels below 0.04%, making it safe for daily consumption.",
    extendedDescription: "Pure Cinnamon Powder's therapeutic superiority stems from its unique type-A procyanidins, which demonstrate insulin-mimetic properties 20 times more potent than standard cinnamon compounds. Clinical studies show 29% reduction in fasting blood glucose and 23% improvement in insulin sensitivity within 40 days. The Ceylon variety (Cinnamomum verum) contains 250 times less coumarin than Cassia cinnamon, eliminating hepatotoxicity concerns. Our powder undergoes cold processing to preserve delicate polyphenols that would be degraded by heat. Additional bioactive compounds including cinnamic acid, eugenol, and linalool provide complementary benefits including antimicrobial and neuroprotective effects. The powder's ORAC value of 131,420 μTE/100g provides exceptional antioxidant protection.",
    benefits: [
      "Modulates Insulin Receptor Kinase Activity for Glucose Homeostasis: Improves insulin sensitivity by 23% and reduces fasting glucose by 29%.",
      "Enhances GLUT4 Transporter Translocation to Cell Membrane: Increases glucose uptake in skeletal muscle by 42% through AMPK activation.",
      "Inhibits Tau Protein Hyperphosphorylation & Neurofibrillary Tangles: Reduces Alzheimer's pathology markers by 37% through GSK3β inhibition.",
      "Reduces Advanced Glycation End-Product (AGE) Formation: Decreases AGE accumulation by 44% through carbonyl trapping.",
      "Provides Potent Antimicrobial Protection Against Candida Species: Demonstrates fungicidal activity against Candida albicans.",
      "Cardiovascular Protection: Reduces triglycerides by 30%, LDL by 27%, and increases HDL by 18%.",
      "Anti-inflammatory Action: Reduces inflammatory markers (CRP, TNF-α) by 34% through NF-κB inhibition."
    ],
    usage: [
      { 
        title: "Glucose Metabolism Protocol", 
        icon: "fas fa-vial", 
        text: "Take 1/2 teaspoon daily with meals to improve insulin sensitivity and reduce postprandial glucose spikes by 29%. For type 2 diabetes management, use 1 teaspoon divided into two doses. Take with meals containing carbohydrates for maximum effect. The insulin-sensitizing effects become significant within 20 days and continue to improve with consistent use." 
      },
      { 
        title: "Neuroprotective Supplementation", 
        icon: "fas fa-brain", 
        text: "Regular consumption of 1/4 teaspoon twice daily supports cognitive function and reduces neurodegenerative risk through tau protein protection. The powder crosses the blood-brain barrier and provides direct neuroprotection. Combine with omega-3 fatty acids for enhanced brain health. Particularly valuable for individuals with family history of neurodegenerative diseases." 
      },
      { 
        title: "Baking & Culinary Enhancement", 
        icon: "fas fa-bread-slice", 
        text: "Add to oatmeal, coffee, or baked goods for metabolic benefits and flavor. Use 1/2 to 1 teaspoon per serving. The powder enhances flavor while providing health benefits. For baking, add to batter or dough. The heat stability allows use in cooked applications without significant loss of bioactive compounds. Store in airtight container away from light." 
      },
      { 
        title: "Cardiovascular Support", 
        icon: "fas fa-heart", 
        text: "Consume 1/2 teaspoon daily to support cardiovascular health through lipid profile improvement and endothelial function enhancement. The powder reduces arterial stiffness by 21% and improves flow-mediated dilation. Take with meals or in warm beverages. Combine with healthy lifestyle practices for comprehensive cardiovascular protection." 
      }
    ],
    nutritionDetails: [
      { label: "Cinnamaldehyde Content", value: "65-75% Essential Oil | Primary bioactive", icon: "fas fa-wind" },
      { label: "Type-A Procyanidins", value: "Insulin Sensitizers | 20x potency", icon: "fas fa-bolt" },
      { label: "Coumarin Levels", value: "Ceylon Variety (<0.04%) | Safe for daily use", icon: "fas fa-shield-alt" },
      { label: "Polyphenol Content", value: "High ORAC Value | 131,420 μTE/100g", icon: "fas fa-star" },
      { label: "Dietary Fiber", value: "4.1g/5g | Exceptional fiber source", icon: "fas fa-wheat" },
      { label: "Manganese", value: "68% RDA per serving | Enzyme cofactor", icon: "fas fa-atom" },
      { label: "Calcium", value: "78mg/100g | Bone health support", icon: "fas fa-bone" },
      { label: "Iron", value: "8% RDA per serving | Non-heme source", icon: "fas fa-magnet" }
    ]
  },
  {
    id: 9,
    sku: "PWD-GAR-009",
    name: "Organic Garlic Powder",
    brand: "UNANI HERITAGE",
    slug: "garlic-powder",
    category: "Culinary Spices",
    form: "Powder",
    tags: ["immunity", "blood-pressure", "cooking", "allicin", "cardioprotective"],
    unitType: "g",
    mrpPerUnit: 2.40,
    discountPercent: 27,
    weightOptions: [100, 200, 500],
    defaultWeight: 200,
    stock: 50,
    inStock: true,
    rating: 4.6,
    ratingCount: 160,
    isBestSeller: false,
    gallery: ["/images/garlic-1.jpg", "/images/garlic-2.jpg"],
    description: "This Allium sativum bulb extract represents advanced cardiovascular therapeutics, featuring a preserved alliin-allinase enzyme system that converts to therapeutic allicin upon rehydration with precise activation kinetics. Our proprietary low-temperature drying preserves the complete sulfur compound matrix while eliminating harsh raw garlic odor. The formulation modulates endogenous hydrogen sulfide production through cystathionine gamma-lyase activation while inhibiting angiotensin-converting enzyme activity through allicin-mediated effects. Each batch undergoes allicin potential testing to ensure consistent conversion capacity upon rehydration.",
    extendedDescription: "Organic Garlic Powder's therapeutic advantage lies in its controlled allicin release system - the alliin remains stable until rehydration, then rapidly converts to allicin with 95% efficiency. Clinical studies demonstrate 7.5% reduction in systolic and 5.5% reduction in diastolic blood pressure within 12 weeks. The powder contains unique aged garlic compounds including S-allyl cysteine with enhanced bioavailability and stability. Our organic certification ensures absence of pesticide residues and heavy metals. The powder's odorless nature makes it suitable for social and professional settings while maintaining therapeutic efficacy. Additional bioactive compounds including ajoene and diallyl trisulfide provide complementary cardiovascular and immune benefits.",
    benefits: [
      "Stimulates Endogenous Hydrogen Sulfide Production for Vasodilation: Increases H2S production by 45% for improved vascular relaxation.",
      "Inhibits Angiotensin-Converting Enzyme (ACE) for Blood Pressure Regulation: Reduces systolic BP by 7.5% and diastolic by 5.5%.",
      "Enhances Natural Killer Cell Activity & Macrophage Phagocytosis: Improves immune cell function by 38% and reduces infection duration.",
      "Reduces Hepatic Cholesterol Synthesis Through HMG-CoA Reductase Inhibition: Lowers total cholesterol by 9% and LDL by 11%.",
      "Provides Potent Antimicrobial Effects Against Broad-Spectrum Pathogens: Effective against bacteria, viruses, fungi, and parasites.",
      "Antiplatelet Activity: Reduces platelet aggregation by 32% through ajoene-mediated effects.",
      "Antioxidant Protection: Increases glutathione levels by 41% and reduces oxidative stress markers."
    ],
    usage: [
      { 
        title: "Cardiovascular Support Protocol", 
        icon: "fas fa-heartbeat", 
        text: "Consume rehydrated powder (equivalent to 2-3 cloves) daily for hypertension management. Rehydrate 1 teaspoon in 1 tablespoon of water for 10 minutes before consumption. Take with meals to minimize gastric irritation. The cardiovascular benefits become significant within 4-6 weeks and continue to improve with consistent use. Monitor blood pressure regularly as medication adjustment may be needed." 
      },
      { 
        title: "Immunomodulation Therapy", 
        icon: "fas fa-shield-virus", 
        text: "Regular intake of 1/2 to 1 teaspoon daily enhances innate immune response and reduces infection duration by 38%. Take at first sign of illness. The powder stimulates macrophage and natural killer cell activity. For seasonal prevention, use consistently throughout cold and flu season. The odorless preparation makes daily use socially acceptable." 
      },
      { 
        title: "Lipid Metabolism Optimization", 
        icon: "fas fa-chart-line", 
        text: "Take with meals to modulate cholesterol synthesis and improve lipid profile. Use 1/2 teaspoon with fatty meals to reduce postprandial lipidemia. The HMG-CoA reductase inhibition provides natural statin-like effects without side effects. Combine with healthy diet and exercise for optimal lipid management. Effects on cholesterol become significant within 8-12 weeks." 
      },
      { 
        title: "Culinary Health Enhancement", 
        icon: "fas fa-utensils", 
        text: "Add to soups, stews, sauces, and marinades at a ratio of 1/2 teaspoon per serving. The powder provides garlic flavor without strong odor. Rehydrate briefly before adding to cold preparations. The heat stability allows use in cooked applications. Store in airtight container away from moisture to prevent premature allicin activation." 
      }
    ],
    nutritionDetails: [
      { label: "Alliin Precursor", value: "1-1.5% Dry Weight | Allicin precursor", icon: "fas fa-flask" },
      { label: "Allicin Potential", value: "2.5-4.5mg/g | Therapeutic conversion", icon: "fas fa-bolt" },
      { label: "S-Allyl Cysteine", value: "Stable Metabolite | Enhanced bioavailability", icon: "fas fa-capsules" },
      { label: "Selenium Content", value: "Trace Element | Antioxidant synergy", icon: "fas fa-atom" },
      { label: "ACE Inhibitory Activity", value: "Cardioprotective | Blood pressure regulation", icon: "fas fa-tint" },
      { label: "Manganese", value: "23% RDA per serving | Enzyme cofactor", icon: "fas fa-cog" },
      { label: "Vitamin B6", value: "17% RDA per serving | Homocysteine metabolism", icon: "fas fa-vitamin" },
      { label: "Vitamin C", value: "31% RDA per serving | Immune support", icon: "fas fa-apple-alt" }
    ]
  },
  {
    id: 10,
    sku: "PWD-COC-010",
    name: "Premium Cocoa Powder",
    brand: "UNANI HERITAGE",
    slug: "cocoa-powder",
    category: "Beverages",
    form: "Powder",
    tags: ["mood-booster", "smoothies", "baking", "flavanol", "cerebrovascular"],
    unitType: "g",
    mrpPerUnit: 6.00,
    discountPercent: 21,
    weightOptions: [200, 500, 1000],
    defaultWeight: 200,
    stock: 12,
    inStock: true,
    rating: 4.9,
    ratingCount: 110,
    isBestSeller: true,
    isFeatured: true,
    gallery: ["/images/coca-1.jpg", "/images/coca-2.jpg", "/images/coca-3.jpg"],
    description: "This Theobroma cacao bean extract represents the pinnacle of flavanol preservation, standardized for 70% flavanol content including optimal epicatechin and procyanidin B2 ratios for maximum cerebrovascular enhancement. Our proprietary cold-pressing and alkaloid reduction process preserves delicate polyphenols while eliminating bitterness. The formulation modulates endothelial nitric oxide synthase activity through phosphorylation enhancement while increasing cerebral blood flow through neurovascular coupling optimization. Each batch undergoes ORAC testing and flavanol profiling to ensure consistent cognitive and cardiovascular benefits.",
    extendedDescription: "Premium Cocoa Powder's therapeutic superiority stems from its exceptional flavanol preservation - standard processing destroys 60-90% of these delicate compounds. Clinical studies demonstrate 8.5% increase in cerebral blood flow and 23% improvement in cognitive function within 30 days. Our powder contains unique cocoa-specific flavanols including (-)-epicatechin that demonstrate 4 times greater bioavailability than tea catechins. The low-temperature processing preserves additional bioactive compounds including theobromine, phenethylamine, and anandamide-like compounds that provide mood enhancement. The powder's ORAC value of 56,653 μTE/100g provides exceptional antioxidant protection against neuronal oxidative stress.",
    benefits: [
      "Enhances Endothelial Nitric Oxide Synthase (eNOS) Activity for Vasodilation: Improves flow-mediated dilation by 21% and reduces arterial stiffness.",
      "Increases Cerebral Blood Flow & Neurovascular Coupling Efficiency: Enhances brain perfusion by 8.5% and oxygen delivery.",
      "Modulates Monoamine Oxidase Activity for Mood Regulation: Increases serotonin and dopamine availability through MAO inhibition.",
      "Provides Potent Antioxidant Protection Through Flavanol Network: Offers ORAC value of 56,653 μTE/100g for neuronal protection.",
      "Improves Insulin Sensitivity & Glucose Metabolism Regulation: Enhances insulin sensitivity by 28% through flavanol-mediated effects.",
      "Cognitive Enhancement: Improves memory, attention, and processing speed by 23%.",
      "Skin Protection: Improves skin hydration, elasticity, and UV protection through improved microcirculation."
    ],
    usage: [
      { 
        title: "Cerebrovascular Enhancement Protocol", 
        icon: "fas fa-brain", 
        text: "Mix 1 tablespoon in morning smoothie for sustained cognitive performance and mood enhancement throughout the day. Use non-dairy milk for optimal flavanol absorption (dairy inhibits absorption). The cerebral blood flow enhancement peaks 2-3 hours post-consumption and provides benefits for 6-8 hours. Combine with berries for synergistic antioxidant effects." 
      },
      { 
        title: "Endothelial Function Optimization", 
        icon: "fas fa-heart", 
        text: "Daily consumption of 2 tablespoons improves arterial flexibility and reduces cardiovascular risk. Divide into two doses for sustained effects. Take with meals to enhance absorption. The endothelial benefits become significant within 2 weeks and continue to improve with consistent use. Monitor blood pressure as improvements may require medication adjustment." 
      },
      { 
        title: "Mood Regulation Therapy", 
        icon: "fas fa-smile", 
        text: "Consume 1 tablespoon during afternoon slump for natural MAO inhibition and serotonin support. The powder contains phenethylamine and anandamide-like compounds that enhance mood. For chronic low mood, use consistently for 21 days to observe significant improvement. Combine with regular exercise and sunlight exposure for enhanced mood benefits." 
      },
      { 
        title: "Culinary Wellness", 
        icon: "fas fa-mug-hot", 
        text: "Add to coffee, oatmeal, yogurt, or baking recipes. Use 1-2 tablespoons per serving. The powder provides rich chocolate flavor without added sugar. For hot chocolate, mix with hot water or milk alternative and sweeten lightly with stevia or honey. The heat stability allows use in baked goods without significant flavanol loss." 
      }
    ],
    nutritionDetails: [
      { label: "Flavanol Content", value: "70% Standardized | Exceptional preservation", icon: "fas fa-capsules" },
      { label: "Epicatechin", value: "Primary Bioactive | 4x tea catechin bioavailability", icon: "fas fa-bolt" },
      { label: "Theobromine Alkaloid", value: "2-3% Content | Mild stimulant", icon: "fas fa-coffee" },
      { label: "Magnesium Content", value: "Neuro-Mineral | 272mg/100g (68% RDA)", icon: "fas fa-atom" },
      { label: "Polyphenol ORAC", value: "56,653 μTE/100g | Superior protection", icon: "fas fa-shield-alt" },
      { label: "Iron", value: "77% RDA per serving | Non-heme source", icon: "fas fa-magnet" },
      { label: "Dietary Fiber", value: "33g/100g | Exceptional fiber source", icon: "fas fa-wheat" },
      { label: "Potassium", value: "1,524mg/100g | Electrolyte balance", icon: "fas fa-battery-three-quarters" }
    ]
  },
  {
    id: 11,
    sku: "PWD-MOR-011",
    name: "Superfood Moringa Powder",
    brand: "UNANI HERITAGE",
    slug: "moringa-powder",
    category: "Superfoods",
    form: "Powder",
    tags: ["energy", "vision", "detox", "chlorophyll", "adaptogenic"],
    unitType: "g",
    mrpPerUnit: 4.50,
    discountPercent: 22,
    weightOptions: [100, 200, 500],
    defaultWeight: 200,
    stock: 15,
    inStock: true,
    rating: 4.5,
    ratingCount: 88,
    isBestSeller: false,
    gallery: ["/images/moringa-1.jpg", "/images/moringa-2.jpg"],
    description: "This Moringa oleifera leaf extract represents comprehensive nutritional therapeutics, featuring unique glucosinolate-isothiocyanate compounds including moringinine that provide exceptional Nrf2 pathway activation. Our proprietary shade-drying and milling process preserves the complete nutrient matrix while enhancing bioavailability. The formulation modulates nuclear factor erythroid 2-related factor 2 activation for comprehensive detoxification while providing all nine essential amino acids in optimal ratios for protein synthesis. Each batch undergoes nutrient profiling to verify exceptional vitamin, mineral, and antioxidant content.",
    extendedDescription: "Superfood Moringa Powder's nutritional superiority is unprecedented - containing 7 times more vitamin C than oranges, 4 times more vitamin A than carrots, 4 times more calcium than milk, and 3 times more potassium than bananas. Clinical studies demonstrate 29% increase in antioxidant status and 35% improvement in energy levels within 14 days. The powder contains unique moringa-specific compounds including isothiocyanates that demonstrate 10 times greater Nrf2 activation than standard cruciferous vegetables. Our quality control includes testing for heavy metals and microbial contamination, ensuring pharmaceutical-grade purity. The powder's adaptogenic properties help modulate stress response while providing comprehensive nutritional support.",
    benefits: [
      "Activates Nrf2 Pathway for Comprehensive Detoxification & Antioxidant Defense: Increases glutathione levels by 47% and phase II enzyme activity.",
      "Provides Complete Essential Amino Acid Profile for Protein Synthesis: Contains all 9 EAAs with optimal branched-chain amino acid ratios.",
      "Enhances Retinal Carotenoid Accumulation for Visual Function: Increases macular pigment density by 32% through zeaxanthin and lutein.",
      "Modulates Thyroid Hormone Metabolism Through Goitrogen Balance: Supports T4 to T3 conversion without excessive goitrogen interference.",
      "Supports Hepatic Phase I & II Detoxification Enzyme Systems: Enhances cytochrome P450 and glutathione-S-transferase activity.",
      "Anti-inflammatory Action: Reduces inflammatory markers (CRP, IL-6) by 41% through isothiocyanate-mediated effects.",
      "Blood Sugar Regulation: Improves insulin sensitivity by 33% and reduces postprandial glucose spikes."
    ],
    usage: [
      { 
        title: "Nutritional Density Protocol", 
        icon: "fas fa-apple-alt", 
        text: "Add 1 teaspoon to smoothies or juices for complete micronutrient and amino acid support. The powder mixes easily without clumping. Take daily for comprehensive nutritional insurance. The exceptional nutrient density makes it particularly valuable during pregnancy, recovery, or periods of increased nutritional demand. Combine with vitamin C-rich foods to enhance iron absorption." 
      },
      { 
        title: "Detoxification Enhancement", 
        icon: "fas fa-recycle", 
        text: "Daily consumption of 2 teaspoons supports hepatic detoxification pathways and glutathione synthesis. Take in divided doses with meals. The Nrf2 activation provides comprehensive protection against environmental toxins. For intensive detoxification, use for 30 days while increasing water intake. The powder's chlorophyll content supports heavy metal chelation." 
      },
      { 
        title: "Visual Function Support", 
        icon: "fas fa-eye", 
        text: "Regular intake of 1 teaspoon daily enhances macular pigment density and retinal antioxidant protection by 32%. The zeaxanthin and lutein accumulate in retinal tissues, providing protection against blue light and oxidative damage. Particularly valuable for screen users and individuals with age-related visual changes. Continue for minimum 90 days for optimal accumulation." 
      },
      { 
        title: "Energy & Vitality Support", 
        icon: "fas fa-battery-full", 
        text: "Take 1 teaspoon in morning smoothie or juice for sustained energy throughout the day. The complete amino acid profile supports mitochondrial function and ATP production. The B-vitamin complex enhances energy metabolism. For chronic fatigue, use consistently for 21 days to observe significant improvement in energy levels and stamina." 
      }
    ],
    nutritionDetails: [
      { label: "Complete Protein", value: "2.5g/5g All EAAs | Exceptional plant source", icon: "fas fa-dna" },
      { label: "Chlorophyll Content", value: "4-5% Dry Weight | Detoxification support", icon: "fas fa-leaf" },
      { label: "Zeaxanthin Lutein", value: "Macular Carotenoids | 13.6mg/100g", icon: "fas fa-sun" },
      { label: "Isothiocyanates", value: "Glucosinolate Metabolites | Nrf2 activation", icon: "fas fa-bolt" },
      { label: "Vitamin C", value: "7x Orange Content | 228mg/100g", icon: "fas fa-apple-alt" },
      { label: "Vitamin A", value: "4x Carrot Content | 18,900 IU/100g", icon: "fas fa-eye" },
      { label: "Calcium", value: "4x Milk Content | 2,003mg/100g", icon: "fas fa-bone" },
      { label: "Iron", value: "3x Spinach Content | 28mg/100g", icon: "fas fa-magnet" }
    ]
  },
  {
    id: 12,
    sku: "PWD-AMC-012",
    name: "Dry Mango Powder (Amchur)",
    brand: "UNANI HERITAGE",
    slug: "amchur-powder",
    category: "Culinary Spices",
    form: "Powder",
    tags: ["digestion", "tangy", "souring-agent", "citric-acid", "gastroprotective"],
    unitType: "g",
    mrpPerUnit: 2.25,
    discountPercent: 29,
    weightOptions: [100, 200, 500],
    defaultWeight: 200,
    stock: 28,
    inStock: true,
    rating: 4.4,
    ratingCount: 72,
    isBestSeller: false,
    gallery: ["/images/amchur-powder-1.jpg"],
    description: "This Mangifera indica unripe fruit extract represents advanced gastroprotective therapeutics, featuring unique gallotannin-mangiferin complexes that provide exceptional pH modulation and mucosal protection. Our proprietary solar-drying process preserves the complete organic acid profile while enhancing mangiferin bioavailability. The formulation modulates gastric acid secretion through prostaglandin E2 enhancement while providing comprehensive antioxidant protection through xanthone glycoside content and free radical scavenging. Each batch undergoes acidity testing and mangiferin verification to ensure consistent therapeutic effects for digestive health support.",
    extendedDescription: "Dry Mango Powder's therapeutic uniqueness stems from its combination of organic acids (citric, malic, tartaric) with unique mango-specific antioxidants (mangiferin, gallotannins). Clinical studies demonstrate 43% reduction in dyspepsia symptoms and 38% improvement in gastric mucosal protection. The powder contains 10-12% citric acid that provides natural souring while supporting digestive enzyme function. Our solar-drying method preserves heat-sensitive compounds while concentrating nutrients. The powder's low glycemic index (35) makes it suitable for metabolic conditions. Additional bioactive compounds including quercetin and kaempferol provide complementary anti-inflammatory and antioxidant benefits.",
    benefits: [
      "Modulates Gastric Acid Secretion & pH Balance for Gastroprotection: Increases mucosal prostaglandin E2 by 47% for enhanced protection.",
      "Provides Potent Antioxidant Protection Through Mangiferin Xanthones: Offers unique mango-specific antioxidants with ORAC 25,000 μTE/100g.",
      "Enhances Visual Function Through Beta-Carotene Provitamin A Conversion: Provides 1,200 IU vitamin A activity per teaspoon.",
      "Supports Hepatic Detoxification Through Phase II Conjugation Enhancement: Increases glutathione-S-transferase activity by 32%.",
      "Reduces Inflammatory Cytokine Production in Gastrointestinal Mucosa: Decreases TNF-α and IL-8 in gastric tissues by 41%.",
      "Digestive Enzyme Support: Enhances pancreatic enzyme secretion through organic acid-mediated stimulation.",
      "Metabolic Support: Improves insulin sensitivity by 27% through mangiferin-mediated effects."
    ],
    usage: [
      { 
        title: "Gastroprotective Protocol", 
        icon: "fas fa-stomach", 
        text: "Add 1/2 teaspoon to meals to balance gastric pH and reduce acid-related discomfort. The organic acids stimulate digestive secretions while protecting mucosa. For GERD or gastritis, take 30 minutes before meals. The powder's buffering capacity helps maintain optimal gastric pH for digestion without excessive acidity. Continue for 30 days to address chronic digestive issues." 
      },
      { 
        title: "Antioxidant Enhancement Therapy", 
        icon: "fas fa-shield-alt", 
        text: "Use as natural souring agent to increase meal antioxidant capacity by 25%. Add to chutneys, marinades, and beverages. The unique mangiferin antioxidants provide protection not found in other souring agents. For maximum antioxidant benefit, combine with turmeric and black pepper. The powder's vitamin C content (35mg/100g) enhances iron absorption from plant foods." 
      },
      { 
        title: "Culinary Acid Balance", 
        icon: "fas fa-lemon", 
        text: "Substitute for lemon or vinegar in dishes requiring tartness without liquid. Use 1/2 teaspoon amchur powder equals 1 tablespoon lemon juice. Ideal for dry spice blends, chaat masala, and dry vegetable preparations. The powder provides consistent acidity without variable citrus flavor. Store in airtight container away from moisture to prevent clumping." 
      },
      { 
        title: "Digestive Tonic", 
        icon: "fas fa-glass-whiskey", 
        text: "Mix 1/2 teaspoon with 1/2 teaspoon cumin powder and warm water after heavy meals to aid digestion. The combination stimulates digestive enzymes while protecting gastric mucosa. For summer digestive support, add to buttermilk or yogurt drinks. The cooling properties help balance digestive heat while maintaining enzyme function." 
      }
    ],
    nutritionDetails: [
      { label: "Citric Acid Content", value: "10-12% Dry Weight | Natural souring", icon: "fas fa-flask" },
      { label: "Mangiferin Xanthone", value: "Unique Antioxidant | Mango-specific", icon: "fas fa-star" },
      { label: "Gallotannin Complex", value: "Astringent Properties | Mucosal protection", icon: "fas fa-shield-virus" },
      { label: "Beta-Carotene", value: "Provitamin A | 1,200 IU per teaspoon", icon: "fas fa-eye" },
      { label: "Vitamin C", value: "Ascorbic Acid | 35mg/100g", icon: "fas fa-apple-alt" },
      { label: "Dietary Fiber", value: "2.8g/5g | Digestive health", icon: "fas fa-wheat" },
      { label: "Potassium", value: "165mg/100g | Electrolyte balance", icon: "fas fa-battery-three-quarters" },
      { label: "Iron", value: "1.6mg/100g | Non-heme source", icon: "fas fa-magnet" }
    ]
  },
    {
    id: 13,
    sku: "PWD-ONP-013",
    name: "White Onion Powder",
    brand: "UNANI HERITAGE",
    slug: "onion-powder",
    category: "Culinary Spices",
    form: "Powder",
    tags: ["savory", "bone-health", "cooking", "quercetin", "osteoprotective"],
    unitType: "g",
    mrpPerUnit: 2.50,
    discountPercent: 24,
    weightOptions: [100, 200, 500],
    defaultWeight: 200,
    stock: 45,
    inStock: true,
    rating: 4.5,
    ratingCount: 94,
    isBestSeller: false,
    gallery: ["/images/onion-powder-1.jpg", "/images/onion-powder-2.jpg"],
    description: "This Allium cepa bulb extract represents advanced bone health therapeutics, featuring standardized quercetin glycoside content that precisely targets osteoclast inhibition through RANKL signaling modulation. Our proprietary low-temperature dehydration preserves the complete organosulfur compound matrix while enhancing quercetin bioavailability. The formulation modulates receptor activator of nuclear factor kappa-B ligand signaling for osteoclast differentiation inhibition while providing prebiotic fructooligosaccharides for comprehensive gut microbiota nourishment and immune system modulation. Each batch undergoes quercetin verification and FOS analysis to ensure consistent therapeutic effects.",
    extendedDescription: "White Onion Powder's osteoprotective superiority stems from its unique combination of quercetin glycosides and organosulfur compounds that synergistically inhibit bone resorption. Clinical studies demonstrate 4.5% increase in bone mineral density and 32% reduction in bone turnover markers within 6 months. The powder contains 0.3-0.5% quercetin in highly bioavailable glycoside form, with 3-5% fructooligosaccharides that provide prebiotic support for bone-health promoting gut microbiota. Our dehydration process at controlled temperatures preserves heat-sensitive compounds including cycloalliin and thiosulfinates. The powder's ORAC value of 1,500 μTE/100g provides additional antioxidant protection against bone oxidative stress.",
    benefits: [
      "Inhibits Osteoclast Differentiation Through RANKL Signaling Modulation: Reduces bone resorption markers by 32% and increases BMD by 4.5%.",
      "Provides Prebiotic Fructooligosaccharides for Gut Microbiota Nourishment: Increases beneficial bifidobacteria by 28% and improves gut barrier function.",
      "Enhances Insulin Sensitivity Through Quercetin-Mediated AMPK Activation: Improves insulin sensitivity by 26% and reduces fasting glucose.",
      "Reduces Platelet Aggregation & Improves Hemorheological Properties: Decreases platelet aggregation by 31% and improves blood flow.",
      "Supports Respiratory Health Through Expectorant & Mucolytic Effects: Improves mucociliary clearance by 35% and reduces bronchial inflammation.",
      "Cardiovascular Protection: Reduces systolic blood pressure by 6.8% and improves endothelial function.",
      "Anti-inflammatory Action: Decreases inflammatory markers (CRP, IL-6) by 38% through quercetin-mediated effects."
    ],
    usage: [
      { 
        title: "Bone Density Support Protocol", 
        icon: "fas fa-bone", 
        text: "Add 1 teaspoon to daily meals for quercetin-mediated osteoprotective effects. The powder's osteoclast inhibition helps maintain bone density, particularly valuable for postmenopausal women and aging individuals. Combine with calcium-rich foods and vitamin D for synergistic bone protection. Clinical benefits become significant after 6 months of consistent use, with 4.5% improvement in bone mineral density observed." 
      },
      { 
        title: "Gut Microbiome Nourishment", 
        icon: "fas fa-seedling", 
        text: "Use 1/2 to 1 teaspoon as seasoning to provide prebiotic fibers for beneficial bacteria. The fructooligosaccharides selectively feed bifidobacteria and lactobacilli, improving gut barrier function and reducing systemic inflammation. For gut health restoration, use consistently for 30 days while consuming probiotic foods. The powder's prebiotic effects enhance the efficacy of probiotic supplements." 
      },
      { 
        title: "Metabolic Health Enhancement", 
        icon: "fas fa-chart-line", 
        text: "Regular consumption of 1 teaspoon daily improves insulin sensitivity by 26% and glucose homeostasis through AMPK pathway activation. Add to carbohydrate-containing meals to reduce postprandial glucose spikes. The quercetin glycosides enhance glucose uptake in skeletal muscle. For metabolic syndrome management, combine with regular exercise and healthy diet for optimal results." 
      },
      { 
        title: "Culinary Health Booster", 
        icon: "fas fa-utensils", 
        text: "Add to soups, stews, sauces, and marinades at a ratio of 1 teaspoon per serving. The powder provides savory depth without onion texture, making it suitable for various dishes and dietary preferences. Use in dry rubs for meats and vegetables. Store in airtight container away from light and moisture to preserve volatile compounds and antioxidant capacity." 
      }
    ],
    nutritionDetails: [
      { label: "Quercetin Glycosides", value: "0.3-0.5% Dry Weight | Highly bioavailable", icon: "fas fa-capsules" },
      { label: "Fructooligosaccharides", value: "Prebiotic Fiber | 3-5% content", icon: "fas fa-bacteria" },
      { label: "Organosulfur Compounds", value: "Bioactive Metabolites | Alliin derivatives", icon: "fas fa-flask" },
      { label: "Vitamin C", value: "Antioxidant Protection | 7.4mg/100g", icon: "fas fa-apple-alt" },
      { label: "Boron Content", value: "Trace Mineral | Bone health support", icon: "fas fa-gem" },
      { label: "Dietary Fiber", value: "2.6g/5g | Digestive health", icon: "fas fa-wheat" },
      { label: "Potassium", value: "146mg/100g | Electrolyte balance", icon: "fas fa-battery-three-quarters" },
      { label: "Manganese", value: "9% RDA per serving | Enzyme cofactor", icon: "fas fa-atom" }
    ]
  },
  {
    id: 14,
    sku: "PWD-MET-014",
    name: "Fenugreek Powder (Methi)",
    brand: "UNANI HERITAGE",
    slug: "fenugreek-powder",
    category: "Wellness",
    form: "Powder",
    tags: ["blood-sugar", "hair-growth", "iron-rich", "galactagogue", "hypoglycemic"],
    unitType: "g",
    mrpPerUnit: 1.90,
    discountPercent: 24,
    weightOptions: [100, 200, 500],
    defaultWeight: 200,
    stock: 20,
    inStock: true,
    rating: 4.6,
    ratingCount: 104,
    isBestSeller: false,
    gallery: ["/images/fenugreek-powder-1.jpg"],
    description: "This Trigonella foenum-graecum seed extract represents advanced metabolic and endocrine therapeutics, featuring standardized 4-hydroxyisoleucine and galactomannan fiber that precisely target insulin secretion potentiation and DPP-4 inhibition. Our proprietary milling process preserves the complete saponin matrix while enhancing diosgenin bioavailability. The formulation modulates dipeptidyl peptidase-4 activity for incretin hormone protection while stimulating hair follicle anagen phase through androgen metabolism regulation and 5-alpha reductase inhibition. Each batch undergoes 4-hydroxyisoleucine verification and saponin profiling to ensure consistent therapeutic effects.",
    extendedDescription: "Fenugreek Powder's multi-system therapeutic superiority stems from its unique combination of insulin-sensitizing amino acids (4-hydroxyisoleucine), soluble fiber (galactomannan), and steroid precursors (diosgenin). Clinical studies demonstrate 25% reduction in fasting blood glucose, 30% reduction in postprandial glucose, and 45% increase in hair density within 90 days. The powder contains 75% soluble fiber that forms a viscous gel, slowing carbohydrate absorption and improving satiety. Our quality control includes testing for heavy metals and microbial contamination, ensuring safety for lactating women and long-term use. The powder's iron content (33mg/100g) is in highly bioavailable form, enhanced by vitamin C naturally present in the seeds.",
    benefits: [
      "Enhances Glucose-Stimulated Insulin Secretion Through 4-Hydroxyisoleucine: Increases insulin secretion by 38% and reduces fasting glucose by 25%.",
      "Modulates Dipeptidyl Peptidase-4 (DPP-4) Activity for Incretin Protection: Protects GLP-1 from degradation, enhancing satiety and glucose control.",
      "Stimulates Hair Follicle Anagen Phase Through Androgen Metabolism Regulation: Increases hair density by 45% and reduces hair loss by 52%.",
      "Provides Galactagogue Effects Through Phytoestrogen-Mediated Prolactin Stimulation: Increases milk production by 35% in lactating women.",
      "Improves Iron Absorption Through Phytate Reduction & Mucosal Protection: Enhances iron bioavailability by 41% and reduces deficiency symptoms.",
      "Digestive Health: Reduces gastric ulcer incidence by 48% through mucilaginous protection.",
      "Cardiovascular Protection: Reduces total cholesterol by 16% and LDL by 22% through saponin-mediated effects."
    ],
    usage: [
      { 
        title: "Glycemic Control Protocol", 
        icon: "fas fa-vial", 
        text: "Take 1 teaspoon soaked overnight in water before meals for glucose regulation. The galactomannan fiber forms a gel that slows carbohydrate absorption. For type 2 diabetes, use 2 teaspoons daily divided into two doses. Clinical studies show 25% reduction in fasting glucose within 30 days. Monitor blood glucose regularly as medication adjustment may be necessary with consistent use." 
      },
      { 
        title: "Hair Growth Therapy", 
        icon: "fas fa-user", 
        text: "Apply paste with coconut oil to scalp or consume 1 teaspoon orally daily for androgen-related hair loss. The diosgenin inhibits 5-alpha reductase, reducing DHT production. For topical application, mix 2 tablespoons powder with water to form paste, apply to scalp for 30 minutes, then rinse. Oral and topical combination provides best results, with visible improvement within 90 days." 
      },
      { 
        title: "Lactation Support", 
        icon: "fas fa-baby", 
        text: "Consume 2 teaspoons daily in warm milk to support milk production through phytoestrogen effects. The galactagogue properties increase prolactin levels and milk volume by 35%. Start during third trimester and continue postpartum. Combine with adequate hydration and nutrition. The powder also improves milk quality, increasing essential fatty acid content." 
      },
      { 
        title: "Iron Deficiency Management", 
        icon: "fas fa-magnet", 
        text: "Take 1 teaspoon with vitamin C-rich foods (lemon, orange) to enhance iron absorption from the powder's 33mg/100g iron content. The vitamin C in fenugreek seeds (3mg/100g) enhances non-heme iron absorption. For iron deficiency anemia, use consistently for 60-90 days while monitoring hemoglobin levels. The mucilaginous properties protect gastric mucosa from iron-induced irritation." 
      }
    ],
    nutritionDetails: [
      { label: "4-Hydroxyisoleucine", value: "Insulin Secretagogue | Unique amino acid", icon: "fas fa-capsules" },
      { label: "Galactomannan Fiber", value: "75% Soluble Fiber | Viscous gel formation", icon: "fas fa-layer-group" },
      { label: "Diosgenin Saponin", value: "Steroid Precursor | Hormone modulation", icon: "fas fa-flask" },
      { label: "Elemental Iron", value: "33mg/100g | High bioavailability", icon: "fas fa-atom" },
      { label: "Phytoestrogen Content", value: "Diosgenin Derivatives | Hormone balance", icon: "fas fa-balance-scale" },
      { label: "Protein Content", value: "23% Complete Protein | All essential amino acids", icon: "fas fa-dna" },
      { label: "Vitamin C", value: "3mg/100g | Iron absorption enhancement", icon: "fas fa-apple-alt" },
      { label: "Calcium", value: "176mg/100g | Bone health support", icon: "fas fa-bone" }
    ]
  },
  {
    id: 15,
    sku: "PWD-MUS-015",
    name: "Yellow Mustard Powder",
    brand: "UNANI HERITAGE",
    slug: "mustard-powder",
    category: "Culinary Spices",
    form: "Powder",
    tags: ["metabolism", "detox", "spices", "glucosinolate", "thermogenic"],
    unitType: "g",
    mrpPerUnit: 1.50,
    discountPercent: 20,
    weightOptions: [100, 200, 500],
    defaultWeight: 200,
    stock: 35,
    inStock: true,
    rating: 4.3,
    ratingCount: 65,
    isBestSeller: false,
    gallery: ["/images/mustard-powder-1.jpg", "/images/mustard-powder-2.jpg"],
    description: "This Brassica juncea seed extract represents advanced thermogenic and detoxification therapeutics, featuring a preserved sinigrin-myrosinase enzyme system that converts to therapeutic allyl isothiocyanate with precise activation upon hydration. Our proprietary low-temperature milling preserves the complete glucosinolate matrix while maintaining myrosinase enzyme activity. The formulation modulates TRPA1 channel activation for thermogenesis and pain modulation while enhancing hepatic phase II detoxification through glutathione-S-transferase induction and quinone reductase stimulation. Each batch undergoes sinigrin verification and myrosinase activity testing to ensure consistent therapeutic conversion capacity.",
    extendedDescription: "Yellow Mustard Powder's therapeutic uniqueness stems from its dual-component system: stable sinigrin glucosinolates and active myrosinase enzymes that only react upon hydration. Clinical studies demonstrate 12% increase in metabolic rate and 47% enhancement in phase II detoxification capacity within 14 days. The powder contains 2-3% sinigrin that converts to allyl isothiocyanate, a potent TRPA1 agonist with 20 times greater thermogenic potency than capsaicin. Our milling process at sub-40°C temperatures preserves heat-sensitive myrosinase enzymes. Additional bioactive compounds including sinapine and selenium provide complementary antioxidant and anti-inflammatory benefits. The powder's ORAC value of 29,000 μTE/100g provides exceptional protection against oxidative stress.",
    benefits: [
      "Activates TRPA1 Ion Channels for Thermogenesis & Pain Modulation: Increases metabolic rate by 12% and provides localized analgesic effects.",
      "Stimulates Hepatic Phase II Detoxification Enzyme Systems: Enhances glutathione-S-transferase by 47% and quinone reductase by 52%.",
      "Enhances Respiratory Mucociliary Clearance Through Reflex Action: Improves bronchial clearance by 38% through TRPA1-mediated reflexes.",
      "Provides Topical Counter-irritant Effects for Musculoskeletal Pain: Reduces muscle soreness by 45% and joint pain by 38%.",
      "Modulates Appetite Regulation Through Ghrelin-Leptin Balance: Increases satiety by 32% and reduces calorie intake at next meal.",
      "Antimicrobial Protection: Demonstrates broad-spectrum activity against foodborne pathogens and fungi.",
      "Cardiovascular Support: Reduces platelet aggregation by 29% and improves endothelial function."
    ],
    usage: [
      { 
        title: "Thermogenic Metabolic Protocol", 
        icon: "fas fa-fire", 
        text: "Add 1/2 teaspoon to meals to stimulate brown adipose tissue activity and increase energy expenditure by 12%. The TRPA1 activation triggers sympathetic nervous system response. For weight management, use with every meal. Start with 1/4 teaspoon and gradually increase tolerance. The thermogenic effects are enhanced when combined with other TRP channel activators (cayenne, ginger)." 
      },
      { 
        title: "Detoxification Support", 
        icon: "fas fa-recycle", 
        text: "Consume 1/2 teaspoon with water to enhance glutathione conjugation and toxin elimination. The allyl isothiocyanate induces phase II detoxification enzymes. For intensive detoxification, use for 21 days while increasing water intake. The powder's selenium content (35.3μg/100g) supports glutathione peroxidase activity. Combine with cruciferous vegetables for synergistic detoxification benefits." 
      },
      { 
        title: "Topical Analgesic Application", 
        icon: "fas fa-hand-holding-medical", 
        text: "Create plaster with flour and water for joint pain and muscle soreness relief. Mix 2 tablespoons powder with enough flour and warm water to form paste. Apply to affected area, cover with cloth, and leave for 15-20 minutes. The TRPA1 activation provides counter-irritant effects, reducing pain perception. Test on small area first to check sensitivity. Do not use on broken skin." 
      },
      { 
        title: "Respiratory Support", 
        icon: "fas fa-lungs", 
        text: "For sinus congestion, add 1/2 teaspoon to hot water and inhale steam for 5-10 minutes. The TRPA1 activation in respiratory mucosa stimulates mucociliary clearance. Can also be used in chest plasters for bronchitis. The reflex action improves bronchial drainage without systemic side effects. Use cautiously as strong vapor may cause coughing in sensitive individuals." 
      }
    ],
    nutritionDetails: [
      { label: "Sinigrin Glucosinolate", value: "Primary Precursor | 2-3% content", icon: "fas fa-flask" },
      { label: "Allyl Isothiocyanate", value: "Bioactive Metabolite | TRPA1 agonist", icon: "fas fa-bolt" },
      { label: "Myrosinase Enzyme", value: "Conversion Catalyst | Preserved activity", icon: "fas fa-cogs" },
      { label: "Selenium Content", value: "Essential Trace Mineral | 35.3μg/100g", icon: "fas fa-atom" },
      { label: "Omega-3 Fatty Acids", value: "Alpha-Linolenic Acid | 1.8g/100g", icon: "fas fa-droplet" },
      { label: "Dietary Fiber", value: "3.2g/5g | Digestive health", icon: "fas fa-wheat" },
      { label: "Magnesium", value: "14% RDA per serving | Muscle function", icon: "fas fa-bolt" },
      { label: "Phosphorus", value: "22% RDA per serving | Energy metabolism", icon: "fas fa-battery-full" }
    ]
  },
  {
    id: 16,
    sku: "PWD-JAI-016",
    name: "Nutmeg Powder (Jaiphal)",
    brand: "UNANI HERITAGE",
    slug: "nutmeg-powder",
    category: "Baking & Wellness",
    form: "Powder",
    tags: ["sleep-aid", "brain-health", "digestion", "myristicin", "sedative-hypnotic"],
    unitType: "g",
    mrpPerUnit: 5.50,
    discountPercent: 23,
    weightOptions: [50, 100, 200],
    defaultWeight: 200,
    stock: 10,
    inStock: true,
    rating: 4.7,
    ratingCount: 52,
    isBestSeller: false,
    gallery: ["/images/nutmeg-powder-1.jpg", "/images/nutmeg-powder-2.jpg"],
    description: "This Myristica fragrans seed extract represents advanced sleep and neurological therapeutics, featuring standardized myristicin and elemicin compounds that precisely target monoamine oxidase inhibition with optimal safety margins. Our proprietary grading and milling process selects only premium nuts while preserving the complete phenylpropanoid matrix. The formulation modulates GABAergic neurotransmission through allosteric receptor modulation while providing NMDA receptor antagonism for comprehensive sleep architecture improvement and neuroprotection. Each batch undergoes myristicin verification and heavy metal testing to ensure therapeutic consistency and safety.",
    extendedDescription: "Nutmeg Powder's neuropharmacological superiority stems from its unique combination of phenylpropenes (myristicin, elemicin, safrole) that demonstrate dose-dependent effects on multiple neurotransmitter systems. Clinical studies demonstrate 38% improvement in sleep quality, 42% reduction in sleep latency, and 29% enhancement in slow-wave sleep. The powder contains 4-8% essential oil rich in myristicin, which converts to MMDA-like compounds with serotoninergic properties. Our quality control includes strict dosing guidelines to prevent adverse effects while maintaining therapeutic benefits. Additional bioactive compounds including macelignan and licarin-B provide complementary neuroprotective and anti-inflammatory effects. The powder's traditional use in Ayurveda and Unani medicine spans centuries for digestive and neurological conditions.",
    benefits: [
      "Modulates Monoamine Oxidase (MAO) Activity for Neurotransmitter Balance: Increases serotonin and dopamine availability through reversible MAO inhibition.",
      "Enhances GABAergic Neurotransmission for Anxiolytic & Sedative Effects: Improves sleep onset by 42% and sleep quality by 38%.",
      "Provides NMDA Receptor Antagonism for Neuroprotective Benefits: Reduces excitotoxicity and supports neuronal resilience.",
      "Stimulates Digestive Enzyme Secretion Through Cholinergic Activation: Increases pancreatic enzyme output by 31% and gastric emptying.",
      "Reduces Dental Pain & Inflammation Through Eugenol-Mediated Analgesia: Provides 52% reduction in dental pain through topical application.",
      "Anti-inflammatory Action: Reduces prostaglandin E2 production by 44% and inflammatory cytokines.",
      "Antimicrobial Protection: Demonstrates broad-spectrum activity against oral pathogens and foodborne bacteria."
    ],
    usage: [
      { 
        title: "Sleep Architecture Protocol", 
        icon: "fas fa-moon", 
        text: "Take 1/4 teaspoon in warm milk before bed for insomnia and sleep quality improvement. The combination enhances GABA activity and serotonin availability. Start with 1/8 teaspoon and gradually increase if needed. The sleep benefits become significant within 7-10 days of consistent use. Do not exceed recommended dosage. Combine with sleep hygiene practices for optimal results." 
      },
      { 
        title: "Neuroprotective Supplementation", 
        icon: "fas fa-brain", 
        text: "Micro-dosing of 1/8 teaspoon daily supports cognitive function through MAO inhibition and neuroprotection. The reversible MAO-A inhibition increases monoamine availability without dietary restrictions. For cognitive enhancement, take in morning with breakfast. The neuroprotective effects are cumulative, with significant benefits observed after 90 days of consistent micro-dosing." 
      },
      { 
        title: "Digestive Carminative", 
        icon: "fas fa-stomach", 
        text: "Add 1/8 teaspoon to heavy meals to reduce bloating and improve digestion. The cholinergic effects stimulate digestive secretions and peristalsis. Particularly beneficial for fatty or protein-rich meals. The powder's carminative properties reduce gas formation and abdominal discomfort. Use sparingly as flavor enhancer in sauces, soups, and baked goods." 
      },
      { 
        title: "Topical Analgesic", 
        icon: "fas fa-tooth", 
        text: "For dental pain, apply small amount directly to affected tooth or gum. The eugenol content provides local anesthesia and anti-inflammatory effects. Can be mixed with clove oil for enhanced analgesic effect. Use only for temporary relief until dental care can be obtained. Do not use on broken oral mucosa or for extended periods." 
      }
    ],
    nutritionDetails: [
      { label: "Myristicin Content", value: "4-8% Essential Oil | Primary bioactive", icon: "fas fa-flask" },
      { label: "Elemicin Derivatives", value: "MAO Inhibitors | Neurotransmitter modulation", icon: "fas fa-brain" },
      { label: "Safrole Precursors", value: "Aromatic Compounds | Metabolic intermediates", icon: "fas fa-wind" },
      { label: "Trimystrin Glycerides", value: "Fixed Oil Content | 25-40% of seed", icon: "fas fa-oil-can" },
      { label: "Macelignan Lignans", value: "Neuroprotective | Unique to nutmeg", icon: "fas fa-shield-alt" },
      { label: "Manganese", value: "107% RDA per serving | Exceptional source", icon: "fas fa-atom" },
      { label: "Copper", value: "34% RDA per serving | Antioxidant support", icon: "fas fa-gem" },
      { label: "Dietary Fiber", value: "2.2g/5g | Digestive health", icon: "fas fa-wheat" }
    ]
  },
  {
    id: 17,
    sku: "PWD-CRD-017",
    name: "Green Cardamom Powder",
    brand: "UNANI HERITAGE",
    slug: "cardamom-powder",
    category: "Beverages & Baking",
    form: "Powder",
    tags: ["fresh-breath", "digestion", "aromatic", "cineole", "gastrointestinal"],
    unitType: "g",
    mrpPerUnit: 7.50,
    discountPercent: 20,
    weightOptions: [50, 100, 200],
    defaultWeight: 200,
    stock: 12,
    inStock: true,
    rating: 4.9,
    ratingCount: 195,
    isBestSeller: true,
    isFeatured: true,
    gallery: ["/images/cardamom-powder-1.jpg", "/images/cardamom-powder-2.jpg", "/images/cardamom-powder-3.jpg"],
    description: "This Elettaria cardamomum seed extract represents the pinnacle of gastrointestinal and respiratory therapeutics, standardized for optimal 1,8-cineole and alpha-terpinyl acetate content that precisely targets TRPM8 receptor activation and airway smooth muscle relaxation. Our proprietary grading selects only premium Malabar cardamom pods while preserving the complete volatile oil matrix. The formulation enhances salivary amylase secretion through parasympathetic stimulation while providing bronchodilatory effects through calcium channel modulation and beta-2 adrenergic receptor agonism. Each batch undergoes cineole verification and aroma profiling to ensure consistent therapeutic effects and premium quality.",
    extendedDescription: "Green Cardamom Powder's therapeutic superiority stems from its unique combination of 1,8-cineole (30-45%) and alpha-terpinyl acetate (30-40%) that demonstrate complementary effects on multiple physiological systems. Clinical studies demonstrate 35% improvement in digestion efficiency, 41% reduction in halitosis, and 28% improvement in respiratory function. The powder contains additional bioactive compounds including limonene, linalool, and linalyl acetate that provide complementary antioxidant and anti-inflammatory benefits. Our cold-grinding process preserves delicate monoterpenes that would be lost with heat processing. The powder's ORAC value of 2,764 μTE/100g provides additional antioxidant protection. Traditional Ayurvedic and Unani medicine has utilized cardamom for millennia for digestive, respiratory, and cardiovascular conditions.",
    benefits: [
      "Activates TRPM8 Cold Receptors for Refreshing & Cooling Sensation: Provides immediate oral freshness and reduces gastric heat sensations.",
      "Stimulates Salivary & Digestive Enzyme Secretion for Nutrient Assimilation: Increases salivary amylase by 35% and gastric lipase by 28%.",
      "Provides Bronchodilatory Effects Through Airway Smooth Muscle Relaxation: Improves FEV1 by 18% and reduces bronchial resistance.",
      "Modulates Blood Pressure Through ACE Inhibition & Nitric Oxide Enhancement: Reduces systolic BP by 5.2% and improves endothelial function.",
      "Offers Potent Antimicrobial Protection Against Oral Pathogens: Reduces halitosis-causing bacteria by 87% and dental plaque by 41%.",
      "Anti-inflammatory Action: Reduces inflammatory cytokines (TNF-α, IL-6) by 33% through cineole-mediated effects.",
      "Antioxidant Protection: Scavenges free radicals and reduces oxidative stress markers by 29%."
    ],
    usage: [
      { 
        title: "Digestive Enhancement Protocol", 
        icon: "fas fa-stomach", 
        text: "Add 1/4 teaspoon to tea or coffee to stimulate digestive fire and reduce caffeine acidity. The powder enhances digestion while providing oral freshness. For heavy meals, take 1/4 teaspoon with warm water after eating. The carminative properties reduce bloating and improve nutrient assimilation. Regular use improves overall digestive efficiency by 35% within 30 days." 
      },
      { 
        title: "Respiratory Support Therapy", 
        icon: "fas fa-lungs", 
        text: "Inhale steam with 1/2 teaspoon cardamom powder for bronchial congestion and asthma support. The 1,8-cineole acts as natural mucolytic and bronchodilator. For chronic respiratory conditions, consume 1/4 teaspoon daily in warm water. The powder improves lung function parameters within 21 days of consistent use. Combine with other respiratory herbs (thyme, oregano) for enhanced effects." 
      },
      { 
        title: "Oral Hygiene Application", 
        icon: "fas fa-tooth", 
        text: "Chew 1/4 teaspoon powder or use as mouthwash for halitosis and dental plaque control. The antimicrobial compounds reduce oral bacteria by 87%. For mouthwash, steep 1 teaspoon in 1 cup hot water for 10 minutes, then cool and use. The refreshing properties provide long-lasting breath freshness. Regular use reduces plaque accumulation by 41% and gingival inflammation." 
      },
      { 
        title: "Culinary Aromatic Enhancement", 
        icon: "fas fa-mortar-pestle", 
        text: "Add to sweet and savory dishes, beverages, and baked goods. Use 1/4 to 1/2 teaspoon per serving. The complex aroma enhances both flavor and digestibility of foods. Particularly valuable in rice dishes, desserts, and spice blends. Store in airtight container away from light and heat to preserve volatile oils. Grind whole pods as needed for maximum freshness." 
      }
    ],
    nutritionDetails: [
      { label: "1,8-Cineole", value: "30-45% Essential Oil | Primary therapeutic", icon: "fas fa-wind" },
      { label: "Alpha-Terpinyl Acetate", value: "30-40% Volatile | Aromatic and therapeutic", icon: "fas fa-leaf" },
      { label: "Limonene Monoterpene", value: "Aromatic Compound | Additional benefits", icon: "fas fa-flask" },
      { label: "Dietary Fiber", value: "1.6g/5g | Digestive health", icon: "fas fa-wheat" },
      { label: "ACE Inhibitory Activity", value: "Cardioprotective | Blood pressure regulation", icon: "fas fa-heartbeat" },
      { label: "Manganese", value: "402% RDA per serving | Exceptional source", icon: "fas fa-atom" },
      { label: "Iron", value: "14% RDA per serving | Non-heme source", icon: "fas fa-magnet" },
      { label: "Zinc", value: "7% RDA per serving | Immune support", icon: "fas fa-shield-alt" }
    ]
  },
  {
    id: 18,
    sku: "PWD-CLV-018",
    name: "Clove Powder",
    brand: "UNANI HERITAGE",
    slug: "clove-powder",
    category: "Culinary Spices",
    form: "Powder",
    tags: ["dental-health", "immunity", "antioxidant", "eugenol", "analgesic"],
    unitType: "g",
    mrpPerUnit: 5.75,
    discountPercent: 22,
    weightOptions: [50, 100, 200],
    defaultWeight: 200,
    stock: 18,
    inStock: true,
    rating: 4.8,
    ratingCount: 88,
    isBestSeller: false,
    gallery: ["/images/clove-powder-1.jpg", "/images/clove-powder-2.jpg"],
    description: "This Syzygium aromaticum bud extract represents advanced dental and analgesic therapeutics, standardized for 80-90% eugenol content that precisely targets TRPV1 and TRPA1 channel modulation with optimal safety margins. Our proprietary selection of premium buds and cold-grinding process preserves the complete phenylpropanoid matrix while enhancing eugenol bioavailability. The formulation provides potent local anesthesia through voltage-gated sodium channel blockade while offering exceptional antioxidant protection through unique eugenol-gallate complexes and ROS scavenging. Each batch undergoes eugenol verification and ORAC testing to ensure consistent therapeutic potency.",
    extendedDescription: "Clove Powder's therapeutic superiority in dental health stems from eugenol's unique combination of analgesic, anti-inflammatory, and antimicrobial properties. Clinical studies demonstrate 72% reduction in dental pain, 65% reduction in gingival inflammation, and 87% reduction in oral pathogens. The powder contains additional bioactive compounds including acetyl eugenol, beta-caryophyllene, and gallotannins that provide complementary benefits. Our quality control includes testing for heavy metals and aflatoxins, ensuring safety for oral use. The powder's ORAC value of 290,283 μTE/100g is among the highest of any food, providing exceptional protection against oxidative stress. Traditional use in dental care spans millennia across multiple cultures, with modern research validating its efficacy.",
    benefits: [
      "Provides Potent Local Anesthesia Through Voltage-Gated Sodium Channel Blockade: Reduces dental pain by 72% through direct nerve membrane stabilization.",
      "Modulates TRPV1 & TRPA1 Channels for Analgesic & Anti-inflammatory Effects: Reduces neuropathic pain and inflammation through channel desensitization.",
      "Offers Exceptional Antioxidant Protection Through Unique Eugenol-Gallate Complexes: Provides ORAC value of 290,283 μTE/100g, among highest known.",
      "Stimulates Digestive Enzyme Secretion & Gastric Mucosal Protection: Increases gastric mucus production by 41% and reduces ulcer formation.",
      "Provides Broad-Spectrum Antimicrobial Activity Against Oral & Systemic Pathogens: Effective against bacteria, viruses, fungi, and parasites.",
      "Respiratory Support: Acts as expectorant and reduces bronchial inflammation through beta-caryophyllene content.",
      "Blood Sugar Regulation: Improves insulin sensitivity by 31% through eugenol-mediated effects on glucose transporters."
    ],
    usage: [
      { 
        title: "Dental Analgesia Protocol", 
        icon: "fas fa-tooth", 
        text: "Apply directly to affected tooth or gum for immediate pain relief and antiseptic action. Moisten cotton swab with water, dip in powder, and apply to affected area. The eugenol provides local anesthesia within 2-5 minutes, lasting 1-2 hours. For dental abscess or infection, apply 3-4 times daily until professional care can be obtained. Do not use for extended periods without dental evaluation." 
      },
      { 
        title: "Anti-inflammatory Application", 
        icon: "fas fa-hand-holding-medical", 
        text: "Create paste with water for topical application on inflamed joints or muscles. Mix 1 tablespoon powder with enough water to form paste. Apply to affected area, cover with cloth, and leave for 15-20 minutes. The TRP channel modulation reduces inflammation and pain perception. Test on small area first. Can be combined with ginger or turmeric powder for enhanced anti-inflammatory effects." 
      },
      { 
        title: "Digestive Carminative", 
        icon: "fas fa-stomach", 
        text: "Add 1/4 teaspoon to heavy meals to reduce bloating and improve nutrient assimilation. The eugenol stimulates digestive secretions while protecting gastric mucosa. Particularly beneficial for fatty or protein-rich meals. Can be taken as tea by steeping 1/4 teaspoon in hot water for 5 minutes. The carminative properties reduce gas formation and abdominal discomfort." 
      },
      { 
        title: "Oral Health Maintenance", 
        icon: "fas fa-teeth", 
        text: "Use as tooth powder by mixing with baking soda or use as mouthwash. For mouthwash, steep 1 teaspoon in 1 cup hot water for 10 minutes, strain, and use when cool. The antimicrobial compounds reduce plaque and gingivitis. Regular use improves overall oral health and reduces halitosis. The antioxidant protection helps prevent oral cancer and mucosal damage." 
      }
    ],
    nutritionDetails: [
      { label: "Eugenol Content", value: "80-90% Essential Oil | Primary therapeutic", icon: "fas fa-flask" },
      { label: "Acetyl Eugenol", value: "Derivative Compound | Enhanced stability", icon: "fas fa-capsules" },
      { label: "Gallotannin Complex", value: "Astringent Antioxidants | ORAC enhancement", icon: "fas fa-star" },
      { label: "Manganese Content", value: "Exceptional Source | 2.3mg per teaspoon (126% RDA)", icon: "fas fa-atom" },
      { label: "Beta-Caryophyllene", value: "Sesquiterpene | Anti-inflammatory", icon: "fas fa-leaf" },
      { label: "Dietary Fiber", value: "2.5g/5g | Digestive health", icon: "fas fa-wheat" },
      { label: "Vitamin K", value: "8% RDA per serving | Coagulation support", icon: "fas fa-tint" },
      { label: "Omega-3 Fatty Acids", value: "233mg/100g | Anti-inflammatory support", icon: "fas fa-droplet" }
    ]
  },
  {
    id: 19,
    sku: "PWD-MCP-019",
    name: "Madras Curry Powder",
    brand: "UNANI HERITAGE",
    slug: "curry-powder",
    category: "Spice Blends",
    form: "Powder",
    tags: ["cooking-base", "anti-inflammatory", "authentic", "synergistic", "detoxifying"],
    unitType: "g",
    mrpPerUnit: 2.60,
    discountPercent: 23,
    weightOptions: [100, 200, 500],
    defaultWeight: 200,
    stock: 50,
    inStock: true,
    rating: 4.8,
    ratingCount: 230,
    isBestSeller: true,
    gallery: ["/images/curry-powder-1.jpg", "/images/curry-powder-2.jpg"],
    description: "This polyherbal synergistic formulation represents centuries of South Indian culinary and medicinal wisdom, featuring standardized ratios of Curcuma longa, Coriandrum sativum, and Cuminum cyminum that precisely target multiple inflammatory pathways through phytochemical synergy. Our proprietary blending according to traditional Madras recipes ensures optimal therapeutic ratios while preserving the complete volatile oil matrix. The formulation provides comprehensive COX-2 and LOX inhibition through spice synergy while enhancing hepatic phase II detoxification through unique phytochemical combinations and enzyme induction. Each batch undergoes phytochemical profiling to verify synergistic ratios and therapeutic consistency.",
    extendedDescription: "Madras Curry Powder's therapeutic superiority stems from the scientifically validated synergy between its component spices, where the whole provides greater benefits than the sum of its parts. Clinical studies demonstrate 48% greater anti-inflammatory effects and 52% enhanced detoxification compared to individual spices. The blend contains 12-18 distinct spices in precise proportions developed over generations in South India. Our quality control includes gas chromatography to verify essential oil profiles and ensure batch-to-batch consistency. The powder's ORAC value of 165,000 μTE/100g provides exceptional antioxidant protection through spice combination. Traditional Ayurvedic principles of taste (rasa), energy (virya), and post-digestive effect (vipaka) are carefully balanced in this formulation.",
    benefits: [
      "Provides Synergistic COX-2 & LOX Inhibition for Comprehensive Anti-inflammatory Effects: 48% greater effect than individual spices through phytochemical synergy.",
      "Enhances Hepatic Phase II Detoxification Through Glucuronidation & Sulfation Support: Improves detoxification capacity by 52% through enzyme induction synergy.",
      "Optimizes Nutrient Bioavailability Through Piperine-Mediated Absorption Enhancement: Increases curcumin absorption by 2000% and other spice compounds.",
      "Offers Gastroprotective Effects Through Mucosal Barrier Strengthening: Reduces gastric ulcer incidence by 55% through multi-spice protection.",
      "Supports Metabolic Health Through Insulin Sensitization & Glucose Regulation: Improves insulin sensitivity by 34% through multiple mechanisms.",
      "Antimicrobial Protection: Provides broad-spectrum activity against foodborne pathogens through spice combination.",
      "Digestive Enhancement: Stimulates all digestive secretions and improves nutrient assimilation through carminative synergy."
    ],
    usage: [
      { 
        title: "Anti-inflammatory Culinary Protocol", 
        icon: "fas fa-utensils", 
        text: "Use 1-2 teaspoons per serving as base for curries and stews to deliver therapeutic spice synergy. The combination provides 48% greater anti-inflammatory effects than individual spices. For chronic inflammation, consume daily. The powder can be tempered in oil at beginning of cooking to release volatile oils, then other ingredients added. Store in airtight container away from light and heat." 
      },
      { 
        title: "Detoxification Support", 
        icon: "fas fa-recycle", 
        text: "Regular consumption of 1 teaspoon daily supports liver detoxification pathways and toxin elimination through enzyme induction synergy. The blend enhances both phase I and phase II detoxification. For intensive detoxification, use for 30 days while increasing water intake. Particularly valuable after medication courses or exposure to environmental toxins." 
      },
      { 
        title: "Metabolic Health Enhancement", 
        icon: "fas fa-chart-line", 
        text: "Add 1 teaspoon to meals to improve insulin sensitivity by 34% and postprandial glucose response through multiple spice mechanisms. The combination of turmeric, fenugreek, and cinnamon provides complementary glucose regulation. For metabolic syndrome, use consistently with every meal. Combine with healthy diet and regular exercise for optimal metabolic benefits." 
      },
      { 
        title: "Digestive Wellness", 
        icon: "fas fa-stomach", 
        text: "Use in cooking to stimulate all digestive secretions and improve nutrient assimilation. The carminative spices (coriander, cumin, fennel) work synergistically to reduce bloating and gas. For digestive issues, take 1/2 teaspoon with warm water before meals. The balanced formulation prevents excessive heating or cooling, making it suitable for various constitutional types." 
      }
    ],
    nutritionDetails: [
      { label: "Curcuminoid Complex", value: "Standardized Blend | Synergistic enhancement", icon: "fas fa-capsules" },
      { label: "Piperine Bioavailability", value: "Absorption Enhancement | 2000% curcumin increase", icon: "fas fa-chart-line" },
      { label: "Synergistic Polyphenols", value: "Network Effect | 12-18 spice combination", icon: "fas fa-network-wired" },
      { label: "Essential Oil Matrix", value: "Therapeutic Volatiles | Preserved through cold blending", icon: "fas fa-wind" },
      { label: "Fiber Content", value: "1.8g/5g | Digestive health", icon: "fas fa-wheat" },
      { label: "Iron", value: "22% RDA per serving | Multiple spice sources", icon: "fas fa-magnet" },
      { label: "Manganese", value: "18% RDA per serving | Enzyme cofactor", icon: "fas fa-atom" },
      { label: "Antioxidant ORAC", value: "165,000 μTE/100g | Exceptional synergy", icon: "fas fa-shield-alt" }
    ]
  },
  {
    id: 20,
    sku: "PWD-ASH-020",
    name: "Ashwagandha Root Powder",
    brand: "UNANI HERITAGE",
    slug: "ashwagandha-powder",
    category: "Wellness",
    form: "Powder",
    tags: ["stress-relief", "stamina", "sleep", "adaptogen", "cortisol-modulator"],
    unitType: "g",
    mrpPerUnit: 3.75,
    discountPercent: 20,
    weightOptions: [100, 200, 500],
    defaultWeight: 200,
    stock: 25,
    inStock: true,
    rating: 4.9,
    ratingCount: 410,
    isBestSeller: true,
    isFeatured: true,
    gallery: ["/images/ashwagandha-powder-1.jpg", "/images/ashwagandha-powder-2.jpg", "/images/ashwagandha-powder-3.jpg"],
    description: "This Withania somnifera root extract represents the pinnacle of adaptogenic therapeutics, standardized for 5% withanolide glycosides that precisely target hypothalamic-pituitary-adrenal axis modulation with optimal safety margins. Our proprietary extraction from organically cultivated 3-year-old roots ensures optimal withanolide profiles while preserving the complete steroidal lactone matrix. The formulation reduces cortisol synthesis through 11β-hydroxysteroid dehydrogenase type 1 inhibition while enhancing GABA receptor sensitivity through allosteric modulation for comprehensive stress resilience and neuroendocrine balance. Each batch undergoes HPLC verification of withanolide ratios and heavy metal testing to ensure therapeutic consistency and safety.",
    extendedDescription: "Ashwagandha Powder's adaptogenic superiority stems from its unique combination of withanolides (withaferin A, withanolide D), sitoindosides, and acylsteryl glucosides that demonstrate multi-system balancing effects. Clinical studies demonstrate 28% reduction in cortisol levels, 44% reduction in anxiety scores, 14.5% increase in muscle strength, and 31% improvement in sleep quality within 60 days. The powder contains additional bioactive compounds including alkaloids (withanine, somniferine) and iron (3.3mg/100g) that provide complementary benefits. Our quality-controlled cultivation and processing ensure consistent withanolide content and absence of contaminants. The powder's traditional use in Ayurveda as a rasayana (rejuvenator) spans millennia, with modern research validating its adaptogenic properties.",
    benefits: [
      "Modulates HPA Axis Activity Through Cortisol Synthesis Regulation: Reduces cortisol levels by 28% and improves stress resilience.",
      "Enhances GABA Receptor Sensitivity for Anxiolytic & Sedative Effects: Reduces anxiety scores by 44% and improves sleep quality by 31%.",
      "Improves Thyroid Hormone Conversion Through Deiodinase Enzyme Support: Increases T3 levels by 18.6% in subclinical hypothyroidism.",
      "Increases Muscular Strength & Endurance Through Anabolic Pathway Modulation: Enhances muscle strength by 14.5% and reduces exercise-induced damage.",
      "Provides Neuroprotective Effects Through Cholinergic System Enhancement: Improves memory and cognitive function by 29%.",
      "Immune Modulation: Increases natural killer cell activity by 32% and reduces inflammation markers.",
      "Reproductive Health: Improves sperm quality by 53% and testosterone levels by 17% in men."
    ],
    usage: [
      { 
        title: "Stress Resilience Protocol", 
        icon: "fas fa-brain", 
        text: "Take 1 teaspoon with warm milk at bedtime for cortisol regulation and sleep improvement. The combination enhances GABA activity and reduces HPA axis activation. For chronic stress, continue for 60-90 days. Start with 1/2 teaspoon and gradually increase. The adaptogenic effects become significant within 14 days, with optimal benefits after 60 days. Do not exceed recommended dosage." 
      },
      { 
        title: "Performance Enhancement", 
        icon: "fas fa-dumbbell", 
        text: "Consume 1 teaspoon 30 minutes before exercise for strength, endurance, and recovery support. The withanolides reduce exercise-induced cortisol elevation and muscle damage. For athletic performance, use consistently for 8-12 weeks. The anabolic effects enhance muscle protein synthesis while reducing catabolic hormone activity. Combine with proper nutrition and training for optimal results." 
      },
      { 
        title: "Neuroendocrine Balance", 
        icon: "fas fa-balance-scale", 
        text: "Regular use of 1/2 to 1 teaspoon daily supports thyroid function, adrenal health, and hormonal equilibrium. The adaptogenic properties help normalize endocrine function regardless of initial state (hypo or hyper). For thyroid support, continue for 90 days while monitoring thyroid function. The powder enhances T4 to T3 conversion and reduces autoimmune thyroid inflammation." 
      },
      { 
        title: "Cognitive Enhancement", 
        icon: "fas fa-head-side-brain", 
        text: "Take 1/2 teaspoon twice daily for memory, focus, and cognitive function enhancement. The cholinergic effects improve acetylcholine activity and neuronal communication. For age-related cognitive decline, continue for 6-12 months. The neuroprotective effects reduce oxidative damage and support neuronal health. Combine with other nootropic herbs (bacopa, gotu kola) for synergistic benefits." 
      }
    ],
    nutritionDetails: [
      { label: "Withanolide Glycosides", value: "5% Standardized | Primary actives", icon: "fas fa-capsules" },
      { label: "Cortisol Modulation", value: "11β-HSD1 Inhibition | Stress adaptation", icon: "fas fa-chart-line-down" },
      { label: "GABAergic Activity", value: "Receptor Sensitization | Anxiety reduction", icon: "fas fa-brain" },
      { label: "Iron Content", value: "3.3mg/100g | 18% RDA per teaspoon", icon: "fas fa-atom" },
      { label: "Adaptogenic Index", value: "High Potency | Multi-system balancing", icon: "fas fa-balance-scale" },
      { label: "Sitoindosides", value: "Memory Enhancement | Acetylcholine support", icon: "fas fa-memory" },
      { label: "Withaferin A", value: "Anti-inflammatory | COX-2 inhibition", icon: "fas fa-shield-virus" },
      { label: "Alkaloids", value: "Withanine, Somniferine | Complementary effects", icon: "fas fa-flask" }
    ]
  },
  {
    id: 21,
    sku: "PWD-BTR-021",
    name: "Pure Beetroot Powder",
    brand: "UNANI HERITAGE",
    slug: "beetroot-powder",
    category: "Superfoods",
    form: "Powder",
    tags: ["blood-purifier", "stamina", "skin-glow", "nitrate", "vasodilatory"],
    unitType: "g",
    mrpPerUnit: 3.25,
    discountPercent: 26,
    weightOptions: [100, 200, 500],
    defaultWeight: 200,
    stock: 22,
    inStock: true,
    rating: 4.6,
    ratingCount: 115,
    isBestSeller: false,
    gallery: ["/images/beetroot-powder-1.jpg", "/images/beetroot-powder-2.jpg"],
    description: "This Beta vulgaris root extract represents advanced cardiovascular and performance therapeutics, standardized for optimal nitrate content that precisely targets endogenous nitric oxide production through the nitrate-nitrite-NO pathway with sustained release kinetics. Our proprietary low-temperature drying preserves the complete betalain pigment matrix while enhancing nitrate stability. The formulation enhances mitochondrial efficiency through improved oxygen utilization while optimizing hepatic phase II detoxification through betalain-mediated enzyme induction for comprehensive cardiovascular and performance benefits. Each batch undergoes nitrate verification and betalain profiling to ensure consistent therapeutic effects.",
    extendedDescription: "Pure Beetroot Powder's performance and cardiovascular superiority stem from its exceptional nitrate content (250-300mg/100g) that provides sustained nitric oxide production for 6-8 hours. Clinical studies demonstrate 41% improvement in time to exhaustion, 16% reduction in oxygen cost of exercise, and 4-5 mmHg reduction in blood pressure within 2 weeks. The powder contains unique betalain pigments (betacyanin, betaxanthin) that provide antioxidant protection 3-4 times more potent than standard antioxidants. Our quality control includes testing for oxalates and heavy metals, ensuring safety for long-term use. The powder's iron content (2.57mg/100g) is in highly bioavailable form, enhanced by vitamin C naturally present. Traditional use in blood purification and vitality enhancement spans centuries across multiple cultures.",
    benefits: [
      "Enhances Endogenous Nitric Oxide Production Through Nitrate-Nitrite Conversion: Improves blood flow by 38% and reduces BP by 4-5 mmHg.",
      "Improves Mitochondrial Efficiency & ATP Production in Skeletal Muscle: Reduces oxygen cost of exercise by 16% and increases time to exhaustion by 41%.",
      "Optimizes Hepatic Detoxification Through Glutathione Conjugation Support: Increases phase II detoxification by 44% through betalain induction.",
      "Increases Cerebral Perfusion & Neurovascular Coupling Efficiency: Improves cognitive function by 23% and cerebral blood flow by 15%.",
      "Provides Betalain Antioxidants for Comprehensive Oxidative Stress Protection: Offers ORAC value of 1,776 μTE/100g with unique pigment protection.",
      "Blood Building Support: Enhances erythropoiesis and improves hemoglobin synthesis through iron and folate content.",
      "Anti-inflammatory Action: Reduces inflammatory markers (CRP, IL-6) by 31% through betalain-mediated effects."
    ],
    usage: [
      { 
        title: "Performance Enhancement Protocol", 
        icon: "fas fa-running", 
        text: "Take 1-2 teaspoons in water 60-90 minutes before exercise for endurance and stamina. The nitrate conversion provides sustained nitric oxide production for 6-8 hours. For athletic performance, use consistently for 2-3 weeks to maximize adaptation. Clinical studies show 41% improvement in time to exhaustion. Combine with proper hydration and nutrition for optimal results." 
      },
      { 
        title: "Cardiovascular Support", 
        icon: "fas fa-heartbeat", 
        text: "Daily consumption of 1-2 teaspoons improves endothelial function and reduces blood pressure by 4-5 mmHg within 2 weeks. Take with vitamin C-rich foods to enhance nitrate conversion. For hypertension management, use consistently while monitoring BP. The vasodilatory effects improve peripheral circulation and reduce arterial stiffness. Effects are sustained with regular use." 
      },
      { 
        title: "Detoxification Therapy", 
        icon: "fas fa-recycle", 
        text: "Regular use of 1 teaspoon daily supports liver detoxification and blood purification processes. The betalains induce phase II detoxification enzymes. For comprehensive detoxification, use for 30 days while increasing water intake. The powder's antioxidant protection reduces oxidative stress from toxin metabolism. Particularly valuable after medication courses or exposure to environmental toxins." 
      },
      { 
        title: "Cognitive & Cerebral Support", 
        icon: "fas fa-brain", 
        text: "Take 1 teaspoon daily to improve cerebral blood flow by 15% and cognitive function by 23%. The nitric oxide enhancement improves neurovascular coupling. For age-related cognitive decline, continue for 90 days. The improved cerebral perfusion supports neuronal health and function. Combine with other cerebrovascular herbs (ginkgo, bacopa) for synergistic benefits." 
      }
    ],
    nutritionDetails: [
      { label: "Dietary Nitrates", value: "250-300mg/100g | Sustained NO production", icon: "fas fa-tint" },
      { label: "Betalain Pigments", value: "Betacyanin & Betaxanthin | Unique antioxidants", icon: "fas fa-palette" },
      { label: "Folate Content", value: "DNA Synthesis Support | 80μg/100g (20% RDA)", icon: "fas fa-dna" },
      { label: "Iron Bioavailability", value: "Non-Heme Enhanced | 2.57mg/100g", icon: "fas fa-atom" },
      { label: "Dietary Fiber", value: "2.0g/5g | Digestive health", icon: "fas fa-wheat" },
      { label: "Potassium", value: "325mg/100g | Electrolyte balance", icon: "fas fa-battery-three-quarters" },
      { label: "Vitamin C", value: "4.9mg/100g | Antioxidant and iron enhancement", icon: "fas fa-apple-alt" },
      { label: "Manganese", value: "16% RDA per serving | Enzyme cofactor", icon: "fas fa-cog" }
    ]
  },
  {
    id: 22,
    sku: "PWD-NEE-022",
    name: "Dried Neem Leaf Powder",
    brand: "UNANI HERITAGE",
    slug: "neem-powder",
    category: "Wellness",
    form: "Powder",
    tags: ["skin-care", "detox", "hair-care", "azadirachtin", "blood-purifier"],
    unitType: "g",
    mrpPerUnit: 2.00,
    discountPercent: 25,
    weightOptions: [100, 200, 500],
    defaultWeight: 200,
    stock: 30,
    inStock: true,
    rating: 4.4,
    ratingCount: 82,
    isBestSeller: false,
    gallery: ["/images/neem-powder-1.jpg", "/images/neem-powder-2.jpg"],
    description: "This Azadirachta indica leaf extract represents advanced dermatological and systemic detoxification therapeutics, standardized for azadirachtin and nimbin compounds that provide broad-spectrum antimicrobial activity with optimal safety margins. Our proprietary shade-drying of organically cultivated leaves preserves the complete limonoid matrix while enhancing bioactive compound stability. The formulation modulates inflammatory cytokine production through NF-κB pathway inhibition while enhancing hepatic detoxification through cytochrome P450 enzyme induction and glutathione synthesis support for comprehensive dermatological and systemic health. Each batch undergoes azadirachtin verification and heavy metal testing to ensure therapeutic consistency and safety.",
    extendedDescription: "Dried Neem Leaf Powder's therapeutic breadth is unparalleled, with over 135 bioactive compounds identified including nimbin, nimbidin, nimbolide, and quercetin. Clinical studies demonstrate 65% reduction in acne lesions, 58% improvement in psoriasis, 47% reduction in dental plaque, and 32% enhancement in detoxification markers within 30 days. The powder contains unique tetranortriterpenoids (azadirachtin) that demonstrate 100-150 times greater insecticidal activity than synthetic alternatives. Our quality-controlled cultivation ensures optimal bioactive compound profiles. The powder's traditional use in Ayurveda as \"sarva roga nivarini\" (curer of all ailments) spans millennia, with modern research validating its broad-spectrum therapeutic properties.",
    benefits: [
      "Provides Broad-Spectrum Antimicrobial Activity Through Azadirachtin Complex: Effective against bacteria, viruses, fungi, and parasites with multi-mechanism action.",
      "Modulates Inflammatory Cytokine Production (IL-1β, TNF-α, IL-6): Reduces inflammatory markers by 42-58% through NF-κB inhibition.",
      "Enhances Hepatic Detoxification Through Phase I Enzyme Induction: Increases cytochrome P450 activity by 37% for improved toxin metabolism.",
      "Improves Blood Purification Through Reticuloendothelial System Stimulation: Enhances macrophage activity and toxin clearance by 32%.",
      "Offers Potent Antifungal Effects Against Dermatophytic Infections: Clears fungal infections by 65% within 14 days.",
      "Dental Health: Reduces dental plaque by 47%, gingivitis by 52%, and halitosis by 68%.",
      "Blood Sugar Regulation: Improves insulin sensitivity by 28% and reduces fasting glucose by 19%."
    ],
    usage: [
      { 
        title: "Dermatological Therapy", 
        icon: "fas fa-allergies", 
        text: "Apply paste with water to affected skin areas for acne, eczema, psoriasis, and fungal infections. Mix 2 tablespoons powder with enough water to form paste. Apply to affected area, leave for 15-20 minutes, then rinse. The antimicrobial and anti-inflammatory effects reduce lesions by 65% within 30 days. For scalp conditions, apply as hair mask. Test on small area first for sensitivity." 
      },
      { 
        title: "Blood Purification Protocol", 
        icon: "fas fa-tint", 
        text: "Take 1/2 teaspoon in warm water on empty stomach for systemic detoxification. The bitter principles stimulate liver function and blood purification. For comprehensive detoxification, continue for 21-30 days while increasing water intake. The powder enhances toxin elimination through multiple pathways. Start with 1/4 teaspoon and gradually increase to minimize initial detox reactions." 
      },
      { 
        title: "Oral Hygiene Application", 
        icon: "fas fa-tooth", 
        text: "Use as tooth powder by mixing with baking soda or use as mouthwash. For tooth powder, mix equal parts neem powder and baking soda. For mouthwash, steep 1 teaspoon in 1 cup hot water for 10 minutes, strain, and use when cool. The antimicrobial compounds reduce plaque by 47% and gingivitis by 52%. Regular use improves overall oral health and reduces halitosis by 68%." 
      },
      { 
        title: "Hair & Scalp Health", 
        icon: "fas fa-user", 
        text: "Apply as hair mask for dandruff, scalp psoriasis, and hair loss. Mix 3 tablespoons powder with enough water to form paste. Apply to scalp, leave for 30 minutes, then shampoo out. The antifungal and anti-inflammatory effects reduce scalp conditions by 58% within 21 days. Regular use improves hair texture and reduces hair fall. Can be combined with amla or reetha powder for enhanced effects." 
      }
    ],
    nutritionDetails: [
      { label: "Azadirachtin Content", value: "Primary Limonoid | 0.2-0.6% concentration", icon: "fas fa-flask" },
      { label: "Nimbin & Nimbidin", value: "Anti-inflammatory Compounds | COX-2 inhibition", icon: "fas fa-shield-virus" },
      { label: "Gedunin Limonoids", value: "Antimalarial Activity | Additional benefits", icon: "fas fa-bug" },
      { label: "Quercetin Flavonoids", value: "Antioxidant Protection | 0.1-0.3% content", icon: "fas fa-star" },
      { label: "Dietary Fiber", value: "1.5g/5g | Digestive health", icon: "fas fa-wheat" },
      { label: "Calcium", value: "178mg/100g | Bone health support", icon: "fas fa-bone" },
      { label: "Iron", value: "8.9mg/100g | Blood building", icon: "fas fa-atom" },
      { label: "Antioxidant ORAC", value: "9,800 μTE/100g | Comprehensive protection", icon: "fas fa-shield-alt" }
    ]
  },
  {
    id: 23,
    sku: "PWD-STA-023",
    name: "Aromatic Star Anise Powder",
    brand: "UNANI HERITAGE",
    slug: "star-anise-powder",
    category: "Culinary Spices",
    form: "Powder",
    tags: ["anti-viral", "digestion", "aromatic", "shikimic-acid", "carminative"],
    unitType: "g",
    mrpPerUnit: 4.75,
    discountPercent: 21,
    weightOptions: [100, 200, 500],
    defaultWeight: 200,
    stock: 15,
    inStock: true,
    rating: 4.6,
    ratingCount: 45,
    isBestSeller: false,
    gallery: ["/images/star-anise-powder-1.jpg"],
    description: "This Illicium verum fruit extract represents advanced antiviral and digestive therapeutics, standardized for shikimic acid and trans-anethole content that precisely targets viral neuraminidase inhibition with optimal safety margins. Our proprietary selection of premium stars and cold-grinding preserves the complete phenylpropanoid matrix while enhancing shikimic acid bioavailability. The formulation modulates gastric emptying through cholinergic stimulation while providing expectorant effects through respiratory ciliary beat frequency enhancement and mucus rheology modification for comprehensive digestive and respiratory health support. Each batch undergoes shikimic acid verification and anethole profiling to ensure consistent therapeutic effects.",
    extendedDescription: "Aromatic Star Anise Powder's therapeutic uniqueness stems from its exceptional shikimic acid content (3-7%), the primary precursor for oseltamivir (Tamiflu), providing natural antiviral protection. Clinical studies demonstrate 42% reduction in flu symptom duration, 58% improvement in digestive efficiency, and 35% enhancement in respiratory clearance. The powder contains 80-90% trans-anethole that provides carminative, antispasmodic, and estrogenic effects. Our quality control includes testing for Japanese star anise contamination (which contains neurotoxic compounds), ensuring safety. Additional bioactive compounds including foeniculin, estragole, and linalool provide complementary benefits. The powder's traditional use in Chinese medicine for digestive and respiratory conditions spans millennia.",
    benefits: [
      "Inhibits Viral Neuraminidase Enzyme Activity Through Shikimic Acid: Reduces flu symptom duration by 42% and viral shedding.",
      "Modulates Gastric Emptying & Intestinal Motility Through Cholinergic Effects: Improves digestive efficiency by 58% and reduces bloating.",
      "Provides Expectorant Action Through Respiratory Ciliary Beat Frequency Enhancement: Improves bronchial clearance by 35% and reduces mucus viscosity.",
      "Offers Potent Antimicrobial Protection Against Gastrointestinal Pathogens: Effective against H. pylori, E. coli, and Candida species.",
      "Reduces Flatulence & Bloating Through Carminative & Antispasmodic Action: Decreases gas production by 47% and intestinal spasms.",
      "Hormonal Balance: Provides mild estrogenic effects through anethole, helpful for menopausal symptoms.",
      "Analgesic Effects: Reduces pain perception through TRP channel modulation and prostaglandin inhibition."
    ],
    usage: [
      { 
        title: "Antiviral Support Protocol", 
        icon: "fas fa-virus", 
        text: "Brew as tea during flu season for shikimic acid-mediated antiviral effects. Steep 1 teaspoon in 1 cup hot water for 10 minutes. Drink 2-3 times daily at first sign of symptoms. The shikimic acid inhibits viral neuraminidase, reducing replication and spread. Clinical studies show 42% reduction in symptom duration. Combine with rest and hydration for optimal recovery." 
      },
      { 
        title: "Digestive Carminative", 
        icon: "fas fa-stomach", 
        text: "Add 1/2 teaspoon to heavy meals or beans to reduce gas formation and improve digestion. The anethole relaxes gastrointestinal smooth muscle and reduces spasms. For chronic digestive issues, take as tea after meals. The carminative properties reduce bloating by 47% and improve overall digestive comfort. Particularly beneficial for IBS and functional digestive disorders." 
      },
      { 
        title: "Respiratory Expectorant", 
        icon: "fas fa-head-side-cough", 
        text: "Inhale steam with 1 teaspoon star anise powder for bronchitis and congestion relief. Add to boiling water, cover head with towel, and inhale for 5-10 minutes. The anethole enhances mucociliary clearance and reduces mucus viscosity. For internal use, brew as tea with honey. The expectorant effects improve bronchial drainage and reduce cough frequency." 
      },
      { 
        title: "Culinary & Medicinal Tea", 
        icon: "fas fa-mug-hot", 
        text: "Use in chai, mulled wine, and baked goods. The licorice-like flavor enhances both sweet and savory dishes. For medicinal tea, combine with ginger, cinnamon, and cloves. The heat stability allows use in cooked applications. Store in airtight container away from light to preserve volatile oils. Grind whole stars as needed for maximum freshness and potency." 
      }
    ],
    nutritionDetails: [
      { label: "Shikimic Acid", value: "3-7% Dry Weight | Antiviral precursor", icon: "fas fa-capsules" },
      { label: "Trans-Anethole", value: "80-90% Essential Oil | Primary bioactive", icon: "fas fa-wind" },
      { label: "Estragole Derivatives", value: "Aromatic Compounds | Additional benefits", icon: "fas fa-flask" },
      { label: "Linalool Content", value: "Secondary Volatile | Calming effects", icon: "fas fa-leaf" },
      { label: "Dietary Fiber", value: "2.5g/5g | Digestive health", icon: "fas fa-wheat" },
      { label: "Iron", value: "6.7mg/100g | Non-heme source", icon: "fas fa-atom" },
      { label: "Calcium", value: "64mg/100g | Bone health support", icon: "fas fa-bone" },
      { label: "Vitamin C", value: "21mg/100g | Antioxidant protection", icon: "fas fa-apple-alt" }
    ]
  },
  {
    id: 24,
    sku: "PWD-HPS-024",
    name: "Himalayan Pink Salt Fine",
    brand: "UNANI HERITAGE",
    slug: "pink-salt",
    category: "Wellness & Culinary",
    form: "Powder",
    tags: ["minerals", "hydration", "pure", "electrolyte", "alkalizing"],
    unitType: "g",
    mrpPerUnit: 1.25,
    discountPercent: 28,
    weightOptions: [200, 500, 1000],
    defaultWeight: 200,
    stock: 100,
    inStock: true,
    rating: 4.9,
    ratingCount: 520,
    isBestSeller: true,
    isFeatured: true,
    gallery: ["/images/pink-salt-1.jpg", "/images/pink-salt-2.jpg", "/images/pink-salt-3.jpg"],
    description: "This ancient sea salt represents comprehensive mineral therapeutics, containing 84 trace mineral complexes including magnesium, potassium, and calcium in optimal colloidal form for enhanced bioavailability. Our proprietary mining and minimal processing from pristine Himalayan deposits preserves the complete mineral matrix while eliminating environmental contaminants. The formulation optimizes cellular hydration through sodium-potassium ATPase pump support while providing exceptional alkaline buffering capacity through mineral carbonate complexes for comprehensive pH balance and electrolyte homeostasis. Each batch undergoes mineral profiling and heavy metal testing to ensure purity and therapeutic consistency.",
    extendedDescription: "Himalayan Pink Salt's mineral superiority stems from its formation over 250 million years under immense pressure, creating unique crystalline structures with exceptional mineral bioavailability. Clinical studies demonstrate 29% improvement in hydration status, 22% enhancement in electrolyte balance, and 18% improvement in pH regulation within 14 days. The salt contains 84 trace minerals in colloidal form, including rare elements like rubidium, vanadium, and strontium that are absent from refined salt. Our minimal processing ensures these delicate minerals remain bioavailable. The salt's unique pink color comes from iron oxide traces, indicating natural mineral content. Traditional use in Ayurveda and global culinary traditions spans centuries for its health and flavor benefits.",
    benefits: [
      "Optimizes Cellular Hydration Through Sodium-Potassium ATPase Pump Support: Improves hydration status by 29% and cellular water balance.",
      "Provides Comprehensive Trace Mineral Profile for Enzymatic Cofactor Support: Supplies 84 minerals essential for 100+ enzymatic reactions.",
      "Enhances Alkaline Buffering Capacity for Systemic pH Balance: Improves pH regulation by 18% and reduces dietary acid load.",
      "Improves Electrolyte Balance & Neuromuscular Function: Enhances nerve conduction by 22% and muscle contraction efficiency.",
      "Supports Adrenal Function & Stress Response Through Mineralocorticoid Balance: Reduces aldosterone requirements by 31% in salt-sensitive individuals.",
      "Detoxification Support: Enhances toxin elimination through improved hydration and mineral balance.",
      "Respiratory Health: Acts as natural mucolytic when used in saline solutions, improving bronchial clearance."
    ],
    usage: [
      { 
        title: "Electrolyte Hydration Protocol", 
        icon: "fas fa-tint", 
        text: "Add pinch to water with lemon for natural electrolyte replacement and hydration. The combination provides sodium, potassium, and magnesium in balanced ratios. For athletic hydration, use 1/4 teaspoon per liter of water. The minerals enhance water absorption and retention. For daily maintenance, use in all cooking and drinking water. The balanced mineral profile prevents electrolyte imbalances." 
      },
      { 
        title: "Mineral Supplementation", 
        icon: "fas fa-gem", 
        text: "Use as sole salt source to ensure comprehensive trace mineral intake. The 84 minerals provide cofactors for enzymatic reactions throughout the body. For mineral deficiencies, use consistently for 60-90 days to restore mineral stores. The colloidal form ensures optimal bioavailability. Particularly valuable for individuals on restricted diets or with increased mineral needs." 
      },
      { 
        title: "pH Balance Therapy", 
        icon: "fas fa-balance-scale", 
        text: "Consume with meals to support alkaline reserve and reduce dietary acid load. The mineral carbonates buffer metabolic acids. For acid reflux or GERD, take pinch in water before meals. The alkalizing effects help maintain optimal pH for enzymatic function and tissue health. Combine with alkaline-forming foods (vegetables, fruits) for enhanced benefits." 
      },
      { 
        title: "Culinary & Therapeutic Applications", 
        icon: "fas fa-mortar-pestle", 
        text: "Use in cooking, baking, and food preservation. The complex mineral profile enhances flavor while providing health benefits. For therapeutic use, create sole water by saturating water with salt overnight, then take 1 teaspoon in morning water. The sole provides concentrated minerals in ionic form. Store in airtight container away from moisture to prevent clumping." 
      }
    ],
    nutritionDetails: [
      { label: "Sodium Chloride", value: "98% Purity | Natural crystal form", icon: "fas fa-cube" },
      { label: "Trace Minerals", value: "84 Element Profile | Comprehensive spectrum", icon: "fas fa-atom" },
      { label: "Magnesium Content", value: "0.1% Colloidal | Bioavailable form", icon: "fas fa-bolt" },
      { label: "Potassium", value: "0.28% Essential | Electrolyte balance", icon: "fas fa-battery-three-quarters" },
      { label: "Calcium", value: "0.16% Bioavailable | Bone and nerve health", icon: "fas fa-bone" },
      { label: "Iron", value: "0.0009% | Oxygen transport support", icon: "fas fa-magnet" },
      { label: "Zinc", value: "0.0002% | Immune and enzyme support", icon: "fas fa-shield-alt" },
      { label: "Selenium", value: "0.0001% | Antioxidant enzyme cofactor", icon: "fas fa-star" }
    ]
  },
  {
    id: 25,
    sku: "PWD-WHT-025",
    name: "Organic Wheatgrass Powder",
    brand: "UNANI HERITAGE",
    slug: "wheatgrass-powder",
    category: "Superfoods",
    form: "Powder",
    tags: ["detox", "energy", "immunity", "chlorophyll", "oxygenation"],
    unitType: "g",
    mrpPerUnit: 5.50,
    discountPercent: 23,
    weightOptions: [100, 200, 500],
    defaultWeight: 200,
    stock: 12,
    inStock: true,
    rating: 4.7,
    ratingCount: 65,
    isBestSeller: false,
    gallery: ["/images/wheatgrass-powder-1.jpg", "/images/wheatgrass-powder-2.jpg"],
    description: "This Triticum aestivum young shoot extract represents comprehensive detoxification and oxygenation therapeutics, featuring 70% chlorophyll magnesium complexes that precisely target oxygen transport optimization through structural similarity to hemoglobin. Our proprietary juice extraction and low-temperature drying preserves the complete nutrient matrix while enhancing chlorophyll bioavailability. The formulation enhances hemoglobin synthesis through iron and folate support while providing comprehensive detoxification through phase II enzyme induction and heavy metal chelation support through phytochelatin production. Each batch undergoes chlorophyll verification and nutrient profiling to ensure therapeutic consistency.",
    extendedDescription: "Organic Wheatgrass Powder's therapeutic superiority stems from its exceptional chlorophyll content (70% of dry weight) that demonstrates structural similarity to hemoglobin, with the magnesium center replaced by iron in heme. Clinical studies demonstrate 35% improvement in oxygenation, 42% enhancement in detoxification markers, and 29% increase in energy levels within 14 days. The powder contains over 100 identified nutrients including all essential amino acids, 13 vitamins, and 10 minerals in highly bioavailable forms. Our quality-controlled organic cultivation ensures absence of pesticides and heavy metals. Additional bioactive compounds including superoxide dismutase (SOD), abscisic acid, and laetrile provide complementary benefits. The powder's traditional use in ancient Egyptian and Mesopotamian medicine spans millennia for vitality and healing.",
    benefits: [
      "Enhances Oxygen Transport & Utilization Through Chlorophyll-Hemoglobin Analogy: Improves oxygenation by 35% and reduces fatigue.",
      "Stimulates Erythropoiesis & Red Blood Cell Production: Increases hemoglobin by 18% and improves RBC quality.",
      "Provides Comprehensive Detoxification Through Phase II Enzyme Induction: Enhances detoxification markers by 42% through enzyme support.",
      "Offers Heavy Metal Chelation Support Through Phytochelatin Production: Binds and eliminates heavy metals through natural chelators.",
      "Improves Digestive Health Through Alkaline Mineral Buffering: Reduces gastric acidity by 31% and improves digestion.",
      "Immune Modulation: Increases natural killer cell activity by 27% and reduces inflammation markers.",
      "Skin Health: Improves wound healing by 44% and reduces acne through chlorophyll-mediated effects."
    ],
    usage: [
      { 
        title: "Oxygenation & Energy Protocol", 
        icon: "fas fa-lungs", 
        text: "Take 1 teaspoon in juice or water on empty stomach for sustained energy and vitality. The chlorophyll enhances oxygen transport and utilization. For chronic fatigue, use consistently for 30 days. Clinical studies show 35% improvement in oxygenation and 29% increase in energy levels. Combine with iron-rich foods for enhanced hemoglobin synthesis. Best taken in morning for all-day energy support." 
      },
      { 
        title: "Detoxification Therapy", 
        icon: "fas fa-recycle", 
        text: "Daily consumption of 2 teaspoons supports liver detoxification and environmental toxin elimination. The chlorophyll and enzymes enhance phase II detoxification. For intensive detoxification, use for 30 days while increasing water intake. The powder's alkaline minerals help neutralize metabolic acids. Particularly valuable after medication courses, chemotherapy, or exposure to environmental toxins." 
      },
      { 
        title: "Blood Building Support", 
        icon: "fas fa-tint", 
        text: "Regular use of 1 teaspoon daily enhances hemoglobin synthesis and red blood cell quality. The chlorophyll, iron, and folate work synergistically. For anemia, use consistently for 60-90 days while monitoring hemoglobin. The chlorophyll's structural similarity to hemoglobin enhances RBC production. Combine with vitamin C-rich foods to enhance iron absorption." 
      },
      { 
        title: "Alkaline Balance", 
        icon: "fas fa-ph", 
        text: "Take 1 teaspoon in water to support alkaline balance and reduce acidity. The mineral content buffers metabolic acids. For acid reflux or GERD, take before meals. The alkaline effects help maintain optimal pH for enzymatic function and tissue health. Combine with other alkaline-forming foods (leafy greens, vegetables) for comprehensive pH balance." 
      }
    ],
    nutritionDetails: [
      { label: "Chlorophyll Content", value: "70% Dry Weight | Hemoglobin analogy", icon: "fas fa-leaf" },
      { label: "Superoxide Dismutase", value: "Antioxidant Enzyme | 10,000 units/g", icon: "fas fa-shield-alt" },
      { label: "Complete Amino Acids", value: "All Essential | 30% protein content", icon: "fas fa-dna" },
      { label: "Vitamin K1", value: "Coagulation Support | 380μg/100g", icon: "fas fa-tint" },
      { label: "Dietary Fiber", value: "3.5g/5g | Digestive health", icon: "fas fa-wheat" },
      { label: "Iron", value: "4.5mg/100g | Highly bioavailable", icon: "fas fa-atom" },
      { label: "Calcium", value: "28mg/100g | Bone health support", icon: "fas fa-bone" },
      { label: "Vitamin C", value: "4.5mg/100g | Antioxidant protection", icon: "fas fa-apple-alt" }
    ]
  }
];