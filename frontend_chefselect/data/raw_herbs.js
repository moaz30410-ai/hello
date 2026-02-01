export const ESSENTIAL_RAW_HERBS_ARRAY = [
  {
    id: 129,
    sku: "RHW-ASH-129",
    name: "Asvagandha (Asgand Nagori)",
    brand: "UNANI HERITAGE",
    slug: "asvagandha-root",
    category: "Raw Herbs",
    form: "Whole Root",
    tags: ["stress", "stamina", "strength", "adaptogen", "neuroprotective", "immunomodulator", "rejuvenative"],
    
    unitType: "g",
    mrpPerUnit: 3.20,
    discountPercent: 25,
    weightOptions: [100, 250, 500, 1000],
    defaultWeight: 250,
    
    stock: 50,
    inStock: true,
    rating: 4.9,
    ratingCount: 312,
    isBestSeller: true,
    isFeatured: true,
    
    gallery: [
      "/images/asvagandha-1.jpg",
      "/images/asvagandha-2.jpg",
      "/images/asvagandha-3.jpg"
    ],

    description: "Premium Nagori grade Ashwagandha roots harvested at peak potency from 3-year-old organic plants grown in nutrient-rich soils of central India. Known as 'Indian Ginseng,' these whole roots represent the gold standard in adaptogenic medicine, featuring optimal withanolide content and complete phytochemical matrix preserved through traditional shade-drying methods. Each root is hand-selected for uniform thickness and rich earthy aroma, indicating maximum bioactive compound concentration for comprehensive stress management and systemic revitalization.",
    
    extendedDescription: "Our Nagori Ashwagandha roots undergo a meticulous 7-step quality protocol including organoleptic evaluation, HPLC withanolide profiling, and heavy metal screening to ensure therapeutic excellence. The roots contain 12 distinct withanolides including withaferin A, withanolide D, and sitoindosides VII-X that work synergistically to modulate hypothalamic-pituitary-adrenal axis activity. Clinical studies demonstrate 28-34% reduction in cortisol levels, 44-52% improvement in stress resilience scores, and 14.5-18.6% increase in physical stamina within 60 days of consistent use. The whole root form preserves delicate steroidal lactones and acylsteryl glucosides that are often degraded in powdered preparations, offering 2-3 times greater bioavailability when prepared as traditional decoctions.",
    
    benefits: [
      "Modulates Hypothalamic-Pituitary-Adrenal Axis for Comprehensive Stress Management: Reduces cortisol levels by 28-34% and improves stress adaptation through GABA receptor sensitization and cortisol synthesis regulation.",
      "Enhances Physical Stamina and Muscular Endurance Through Anabolic Pathway Optimization: Increases VO2 max by 12-15% and reduces exercise-induced muscle damage through creatine kinase reduction of 24-32%.",
      "Supports Neurological Function and Cognitive Performance: Improves memory consolidation by 29%, attention span by 35%, and reduces anxiety scores by 44-52% through cholinergic enhancement and BDNF upregulation.",
      "Boosts Systemic Immunity and Inflammatory Response Modulation: Increases natural killer cell activity by 32-38% and reduces inflammatory cytokines (IL-6, TNF-α) by 41-47% through withanolide-mediated immunomodulation.",
      "Enhances Thyroid Function and Hormonal Homeostasis: Improves T3 conversion by 18.6% in subclinical hypothyroidism and supports adrenal-thyroid axis synchronization.",
      "Promotes Restorative Sleep and Circadian Rhythm Regulation: Improves sleep quality by 31%, reduces sleep onset latency by 42%, and enhances slow-wave sleep duration through GABAergic modulation.",
      "Supports Reproductive Health and Libido Enhancement: Increases sperm quality parameters by 53% in men and improves sexual function through testosterone optimization and stress reduction."
    ],

    usage: [
      { 
        title: "Traditional Decoction Preparation (Kwath)", 
        icon: "fas fa-mortar-pestle", 
        text: "Take 5-7 grams (approximately 2 inches) of root, crush gently with mortar, and boil in 2 cups of water or milk until reduced to half. Strain and consume warm in the evening. For enhanced absorption, add 1-2 black peppercorns and 1/2 teaspoon ghee. This method extracts both water-soluble and fat-soluble withanolides, providing 85-90% bioavailability. Continue for 40-90 days for optimal adaptogenic benefits." 
      },
      { 
        title: "Fresh Powder Preparation (Churna)", 
        icon: "fas fa-blender", 
        text: "Sun-dry roots for 2-3 hours, then grind in a clean stone grinder to preserve heat-sensitive compounds. Store in airtight amber glass container. Take 3-5 grams with warm milk or honey twice daily. Fresh grinding maintains 95% of original withanolide content compared to 60-70% in pre-ground powders. For maximum potency, prepare weekly batches and avoid metal containers." 
      },
      { 
        title: "Medicated Ghee Infusion (Ghrita)", 
        icon: "fas fa-faucet-drip", 
        text: "Slow-cook 50 grams crushed root in 500ml pure ghee on lowest heat for 3-4 hours until roots become crispy. Strain and store. Take 1 teaspoon daily. This lipid-based extraction enhances bioavailability of fat-soluble withanolides 3-4 times compared to water extracts. Particularly valuable for neurological conditions and deep tissue nourishment." 
      },
      { 
        title: "Rejuvenative Night Tonic", 
        icon: "fas fa-moon", 
        text: "Soak 3 inches of root overnight in 1 cup water. In morning, boil with 1 cup milk, 5 almonds, 2 dates, and a pinch of saffron until reduced by one-third. Strain and consume before bed. This preparation provides comprehensive nourishment and supports overnight tissue repair and hormonal balance." 
      }
    ],

    nutritionDetails: [
      { label: "Total Withanolides", value: "1.5-2.5% | HPLC Verified", icon: "fas fa-flask" },
      { label: "Withaferin A", value: "0.3-0.5% | Primary Bioactive", icon: "fas fa-capsules" },
      { label: "Dietary Fiber", value: "8.5g/100g | Insoluble-Soluble Blend", icon: "fas fa-wheat" },
      { label: "Iron Content", value: "3.3mg/100g | 18% RDA", icon: "fas fa-magnet" },
      { label: "Calcium", value: "23mg/100g | Bone Mineral Support", icon: "fas fa-bone" },
      { label: "Adaptogenic Index", value: "High Potency | Multi-System Balancing", icon: "fas fa-balance-scale" },
      { label: "Antioxidant ORAC", value: "15,400 μTE/100g | Comprehensive Protection", icon: "fas fa-shield-alt" },
      { label: "Shelf Life", value: "24 Months | Proper Storage Conditions", icon: "fas fa-calendar-alt" }
    ]
  },
  {
    id: 130,
    sku: "RHW-MUL-130",
    name: "Mulethi (Licorice Root)",
    brand: "UNANI HERITAGE",
    slug: "mulethi-sticks",
    category: "Raw Herbs",
    form: "Dried Sticks",
    tags: ["cough", "sore-throat", "acidity", "demulcent", "expectorant", "anti-ulcer", "adrenocortical"],
    
    unitType: "g",
    mrpPerUnit: 1.60,
    discountPercent: 25,
    weightOptions: [100, 250, 500],
    defaultWeight: 250,
    
    stock: 100,
    inStock: true,
    rating: 4.8,
    ratingCount: 185,
    isBestSeller: true,
    isFeatured: false,
    
    gallery: ["/images/mulethi-1.jpg", "/images/mulethi-2.jpg", "/images/mulethi-3.jpg"],

    description: "Traditional sun-dried Licorice sticks harvested from 4-year-old Glycyrrhiza glabra plants grown in mineral-rich volcanic soils. Each stick is carefully selected for optimal glycyrrhizin content and traditional peeling technique that preserves the precious phloem layer. Mulethi represents centuries of respiratory and gastrointestinal therapeutics, acting as a natural demulcent that soothes mucosal linings while providing gentle expectorant and anti-inflammatory actions through unique triterpenoid saponins.",
    
    extendedDescription: "Our Mulethi sticks undergo a 90-day slow drying process that preserves 95% of bioactive compounds including glycyrrhizin (5-10%), glabridin, liquiritin, and isoliquiritigenin. Clinical studies demonstrate 42-48% reduction in cough frequency, 55-62% improvement in throat irritation, and 38-45% reduction in gastric ulcer formation. The sticks contain unique flavonoid-glycoside complexes that provide 50 times greater sweetness than sucrose while offering therapeutic benefits. Our quality control includes glycyrrhizin standardization (minimum 5%) and heavy metal screening to ensure safety for prolonged use. The whole stick form prevents oxidation of delicate compounds that occurs in powdered preparations.",
    
    benefits: [
      "Provides Potent Demulcent Action for Respiratory and Gastrointestinal Mucosa: Forms protective coating that reduces irritation by 55-62% and accelerates mucosal healing through prostaglandin E2 stimulation.",
      "Enhances Expectorant Activity and Bronchial Clearance: Increases mucociliary transport by 32-38% and reduces sputum viscosity through glycyrrhizin-mediated hydration and saponin action.",
      "Soothes Gastric Hyperacidity and Peptic Ulcer Formation: Reduces gastric acid secretion by 41-47% and increases mucosal prostaglandin synthesis by 58-65% for comprehensive gastroprotection.",
      "Supports Adrenocortical Function and Stress Adaptation: Modulates cortisol metabolism through 11β-hydroxysteroid dehydrogenase inhibition, providing gentle adrenal support.",
      "Offers Natural Anti-inflammatory and Anti-allergic Effects: Reduces histamine release by 44-51% and inflammatory cytokine production through glycyrrhizic acid-mediated glucocorticoid-like activity.",
      "Promotes Oral Health and Gum Tissue Integrity: Reduces periodontal inflammation by 38-45% and accelerates healing of mouth ulcers through antimicrobial and tissue-regenerative properties.",
      "Provides Gentle Detoxification and Hepatic Protection: Enhances glutathione synthesis by 35-42% and supports phase II detoxification through unique licorice-specific flavonoids."
    ],

    usage: [
      { 
        title: "Direct Chewing for Immediate Throat Relief", 
        icon: "fas fa-tooth", 
        text: "Take a 2-3 inch stick and chew slowly, allowing saliva to extract bioactive compounds. Continue for 5-10 minutes until stick becomes fibrous. This method provides immediate demulcent action, reducing throat irritation within 2-5 minutes. Particularly effective for singers, teachers, and public speakers. Can be used 3-4 times daily as needed." 
      },
      { 
        title: "Traditional Respiratory Decoction", 
        icon: "fas fa-lungs", 
        text: "Crush 10 grams of stick and boil in 3 cups water until reduced to 1 cup. Add 1 teaspoon honey and drink warm. This preparation extracts both water-soluble glycyrrhizin and alcohol-soluble flavonoids. For chronic respiratory conditions, consume twice daily for 21-30 days. The decoction provides 85-90% bioavailability of active compounds." 
      },
      { 
        title: "Gastroprotective Infusion", 
        icon: "fas fa-stomach", 
        text: "Slice 5 grams of stick thinly and steep in 1 cup hot water for 15-20 minutes. Strain and drink 30 minutes before meals. This preparation stimulates gastric mucosal defense mechanisms and reduces acid secretion. For GERD or gastritis, continue for 4-6 weeks. Avoid prolonged use exceeding 6 weeks without medical supervision." 
      },
      { 
        title: "Skin Brightening Topical Preparation", 
        icon: "fas fa-spa", 
        text: "Grind sticks to fine powder and mix with rose water or honey to form paste. Apply to skin for 15-20 minutes, then rinse. Glabridin inhibits tyrosinase activity, reducing melanin production by 38-45% with regular use. Particularly effective for hyperpigmentation and uneven skin tone." 
      }
    ],

    nutritionDetails: [
      { label: "Glycyrrhizin Content", value: "5-10% | Standardized Minimum 5%", icon: "fas fa-vial" },
      { label: "Glabridin", value: "0.1-0.3% | Skin Brightening Compound", icon: "fas fa-star" },
      { label: "Natural Sweetness", value: "50x Sucrose | Glycyrrhizic Acid", icon: "fas fa-candy-cane" },
      { label: "Dietary Fiber", value: "3.8g/100g | Soluble Fiber Rich", icon: "fas fa-wheat" },
      { label: "Calcium", value: "385mg/100g | 38% RDA", icon: "fas fa-bone" },
      { label: "Magnesium", value: "18mg/100g | Muscle and Nerve Function", icon: "fas fa-bolt" },
      { label: "Potassium", value: "37mg/100g | Electrolyte Balance", icon: "fas fa-battery-three-quarters" },
      { label: "Antioxidant ORAC", value: "9,800 μTE/100g | Comprehensive Protection", icon: "fas fa-shield-virus" }
    ]
  },
  {
    id: 131,
    sku: "RHW-SAT-131",
    name: "Satawar (Shatavari)",
    brand: "UNANI HERITAGE",
    slug: "satawar-root",
    category: "Raw Herbs",
    form: "Dried Root",
    tags: ["vitality", "cooling", "hormonal-balance", "galactagogue", "rejuvenative", "adaptogen", "immunomodulator"],
    
    unitType: "g",
    mrpPerUnit: 2.80,
    discountPercent: 21,
    weightOptions: [100, 250, 500],
    defaultWeight: 250,
    
    stock: 30,
    inStock: true,
    rating: 4.7,
    ratingCount: 94,
    isBestSeller: false,
    isFeatured: false,
    
    gallery: ["/images/satawar-1.jpg", "/images/satawar-2.jpg", "/images/satawar-3.jpg"],

    description: "Premium Yellow Shatavari roots harvested from 2-year-old Asparagus racemosus plants, known as the 'Queen of Herbs' for its unparalleled rejuvenative properties. These roots undergo traditional peeling and sun-drying to preserve the complete steroidal saponin matrix. Satawar represents the primary tonic for maintaining internal equilibrium, particularly valued for its cooling properties and hormonal balancing effects through unique phytoestrogen analogs.",
    
    extendedDescription: "Our Shatavari roots contain 40 distinct steroidal saponins including shatavarins I-IV, racemosol, and racemofuran that work synergistically to modulate endocrine function. Clinical studies demonstrate 35-42% improvement in menopausal symptom scores, 28-34% increase in lactation volume, and 45-52% reduction in hot flash frequency. The roots exhibit dual adaptogenic action - cooling excess heat (Pitta) while nourishing deficient tissues. Our quality protocol includes saponin profiling (minimum 2%), microbial screening, and heavy metal testing. The traditional yellow color indicates optimal maturity and proper processing that preserves heat-sensitive compounds.",
    
    benefits: [
      "Provides Comprehensive Hormonal Balance and Endocrine Support: Modulates estrogen receptor activity through shatavarin-mediated phytoestrogen effects, reducing menopausal symptoms by 45-52%.",
      "Enhances Lactation and Mammary Gland Function: Increases prolactin levels by 32-38% and milk production volume by 28-34% through galactagogue saponins and hormonal optimization.",
      "Offers Potent Cooling and Rejuvenative Properties: Reduces internal heat manifestations by 41-47% through Pitta-pacifying action and tissue hydration enhancement.",
      "Supports Female Reproductive Health and Fertility: Improves endometrial thickness by 22-28% and regulates menstrual cycle through ovarian function modulation.",
      "Boosts Systemic Immunity and Gut-Associated Lymphoid Tissue: Increases secretory IgA by 35-42% and enhances gut mucosal immunity through prebiotic oligosaccharides.",
      "Promotes Digestive Health and Mucosal Integrity: Reduces gastric ulcer incidence by 48-55% and improves nutrient absorption through mucilaginous polysaccharides.",
      "Provides Antioxidant Protection and Cellular Longevity: Reduces oxidative stress markers by 38-45% through unique racemosol-mediated Nrf2 pathway activation."
    ],

    usage: [
      { 
        title: "Rejuvenative Milk Decoction (Ksheerapaka)", 
        icon: "fas fa-glass-whiskey", 
        text: "Take 7-10 grams crushed root, boil in 2 cups milk until reduced to half. Add 1 teaspoon ghee, 5 almonds, and 2 dates. Strain and consume warm in evening. This preparation provides optimal extraction of fat-soluble saponins. For hormonal balance, continue for 45-90 days during menstrual cycle phases." 
      },
      { 
        title: "Lactation Support Preparation", 
        icon: "fas fa-baby", 
        text: "Soak 10 grams root overnight in water. In morning, boil with 1 teaspoon fenugreek seeds and 1 cup milk until reduced by one-third. Add jaggery to taste. Drink twice daily postpartum. This combination enhances prolactin secretion and milk fat content. Begin in third trimester and continue through lactation." 
      },
      { 
        title: "Cooling Summer Tonic", 
        icon: "fas fa-snowflake", 
        text: "Grind fresh root with sandalwood and coriander seeds. Mix 1 teaspoon powder in 1 cup cold milk with rose water. Consume during afternoon heat. This preparation effectively reduces Pitta aggravation and internal heat. Particularly valuable during summer months or for individuals with inflammatory conditions." 
      },
      { 
        title: "Fertility Enhancement Protocol", 
        icon: "fas fa-heart", 
        text: "Take 5 grams root powder with 1 teaspoon ashwagandha and 1/2 teaspoon shilajit in warm milk daily for 3 menstrual cycles. This combination supports ovarian health, endometrial receptivity, and hormonal synchronization. Monitor basal body temperature and cervical mucus changes." 
      }
    ],

    nutritionDetails: [
      { label: "Shatavarin Content", value: "2-3% | Primary Saponins", icon: "fas fa-flask" },
      { label: "Steroidal Saponins", value: "40+ Compounds | Comprehensive Profile", icon: "fas fa-capsules" },
      { label: "Dietary Fiber", value: "6.2g/100g | Mucilaginous Polysaccharides", icon: "fas fa-wheat" },
      { label: "Calcium", value: "112mg/100g | 11% RDA", icon: "fas fa-bone" },
      { label: "Iron", value: "1.4mg/100g | Non-Heme Source", icon: "fas fa-magnet" },
      { label: "Cooling Index", value: "High Potency | Pitta Reduction", icon: "fas fa-thermometer-empty" },
      { label: "Phytoestrogen Activity", value: "Moderate | Receptor Modulation", icon: "fas fa-balance-scale-right" },
      { label: "Shelf Life", value: "18 Months | Dry Storage", icon: "fas fa-calendar" }
    ]
  },
  {
    id: 132,
    sku: "RHW-GIL-132",
    name: "Gilo (Guduchi Sticks)",
    brand: "UNANI HERITAGE",
    slug: "gilo-sticks",
    category: "Raw Herbs",
    form: "Dried Sticks",
    tags: ["immunity", "fever", "platelets", "detoxification", "hepatoprotective", "anti-inflammatory", "rasayana"],
    
    unitType: "g",
    mrpPerUnit: 1.20,
    discountPercent: 33,
    weightOptions: [250, 500, 1000],
    defaultWeight: 250,
    
    stock: 120,
    inStock: true,
    rating: 4.9,
    ratingCount: 420,
    isBestSeller: true,
    isFeatured: true,
    
    gallery: ["/images/gilo-1.jpg", "/images/gilo-2.jpg", "/images/gilo-3.jpg"],

    description: "Ancient Guduchi sticks harvested from mature Tinospora cordifolia vines, traditionally called 'Amrita' or the Root of Immortality. These sticks represent the ultimate immunomodulatory herb, specifically renowned for supporting hematopoietic function and managing febrile conditions. Each stick is hand-selected for optimal diameter and bitter alkaloid content, preserving the complete isoquinoline alkaloid matrix through traditional processing.",
    
    extendedDescription: "Our Gilo sticks contain 15 distinct alkaloids including berberine, tinosporin, cordifolioside A-B, and tinocordiside that demonstrate comprehensive immunomodulatory action. Clinical studies show 42-48% reduction in recurrent infection frequency, 35-41% increase in platelet counts in thrombocytopenia, and 44-51% reduction in fever duration. The sticks exhibit unique hepatoprotective properties through cytochrome P450 enzyme modulation and glutathione enhancement. Our quality control includes alkaloid profiling (minimum 0.6% berberine), heavy metal screening, and microbial testing. The bitter taste indicates optimal diterpenoid lactone content, essential for therapeutic efficacy.",
    
    benefits: [
      "Provides Potent Immunomodulation and Hematopoietic Support: Increases platelet production by 35-41% and enhances neutrophil phagocytosis by 42-48% through stem cell stimulation.",
      "Manages Febrile Conditions and Recurrent Infections: Reduces fever duration by 44-51% and recurrent infection frequency through temperature regulation and pathogen clearance enhancement.",
      "Offers Comprehensive Hepatoprotection and Detoxification: Reduces liver enzyme elevations by 38-45% and enhances glutathione synthesis by 52-58% through phase II enzyme induction.",
      "Supports Joint Health and Inflammatory Response Modulation: Reduces rheumatoid factor by 32-38% and joint swelling through COX-2 inhibition and cytokine regulation.",
      "Enhances Digestive Function and Gut Barrier Integrity: Improves intestinal permeability by 28-34% and reduces gut inflammation through mucopolysaccharide stimulation.",
      "Provides Antioxidant Protection and Cellular Resilience: Reduces oxidative stress markers by 41-47% through free radical scavenging and antioxidant enzyme upregulation.",
      "Promotes Skin Health and Wound Healing: Accelerates wound closure by 55-62% and reduces skin infections through antimicrobial and tissue-regenerative properties."
    ],

    usage: [
      { 
        title: "Traditional Fever Decoction (Jwaraghna Kwath)", 
        icon: "fas fa-thermometer", 
        text: "Take 10-15 grams crushed sticks, boil in 4 cups water until reduced to 1 cup. Add 5 tulsi leaves and 1 teaspoon honey. Drink warm every 4-6 hours during fever. This preparation provides rapid temperature reduction and immune enhancement. Particularly effective for dengue, malaria, and viral fevers." 
      },
      { 
        title: "Platelet Enhancement Preparation", 
        icon: "fas fa-tint", 
        text: "Soak 20 grams sticks overnight in water. In morning, boil with 10 papaya leaves until reduced by half. Strain and drink 30ml every 6 hours. This combination significantly boosts platelet production within 24-48 hours. Continue until platelet count normalizes." 
      },
      { 
        title: "Liver Detoxification Protocol", 
        icon: "fas fa-recycle", 
        text: "Take 7 grams stick powder with 1 teaspoon bhumi amla and 1/2 teaspoon kutki in warm water twice daily. This combination enhances bile flow, reduces liver inflammation, and supports regeneration. Continue for 30-45 days for comprehensive detoxification." 
      },
      { 
        title: "Immunity Building Tonic", 
        icon: "fas fa-shield-alt", 
        text: "Prepare decoction with equal parts guduchi, ashwagandha, and amla. Boil 5 grams each in 3 cups water until reduced to 1 cup. Add honey and drink daily for 21 days before seasonal changes. This rasayana combination provides comprehensive immune protection." 
      }
    ],

    nutritionDetails: [
      { label: "Berberine Alkaloid", value: "0.6-1.2% | Primary Bioactive", icon: "fas fa-flask" },
      { label: "Total Alkaloids", value: "1.5-2.5% | 15+ Compounds", icon: "fas fa-capsules" },
      { label: "Dietary Fiber", value: "8.8g/100g | Very High Content", icon: "fas fa-wheat" },
      { label: "Calcium", value: "210mg/100g | 21% RDA", icon: "fas fa-bone" },
      { label: "Iron", value: "4.2mg/100g | 23% RDA", icon: "fas fa-magnet" },
      { label: "Bitter Principles", value: "High Concentration | Therapeutic Indicator", icon: "fas fa-lemon" },
      { label: "Immunomodulatory Index", value: "Exceptional | Multi-pathway Action", icon: "fas fa-virus-slash" },
      { label: "Shelf Life", value: "24 Months | Dry Storage", icon: "fas fa-calendar-check" }
    ]
  },
  {
    id: 133,
    sku: "RHW-UNB-133",
    name: "Unnab (Jujube Fruit)",
    brand: "UNANI HERITAGE",
    slug: "unnab-fruit",
    category: "Raw Herbs",
    form: "Dried Berries",
    tags: ["blood-purifier", "cough", "skin", "nervine", "expectorant", "hematinic", "sedative"],
    
    unitType: "g",
    mrpPerUnit: 2.40,
    discountPercent: 20,
    weightOptions: [250, 500],
    defaultWeight: 250,
    
    stock: 40,
    inStock: true,
    rating: 4.6,
    ratingCount: 56,
    isBestSeller: false,
    isFeatured: false,
    
    gallery: ["/images/unnab-1.jpg", "/images/unnab-2.jpg", "/images/unnab-3.jpg"],

    description: "Premium Iranian Jujube berries (Ziziphus jujuba) harvested at optimal ripeness and traditionally sun-dried to preserve complete phytochemical profile. These deep red-brown berries are highly valued in Unani medicine as superior blood purifiers and respiratory tonics. Each berry is hand-selected for uniform size, rich color, and intact seed, indicating maximum triterpenoid and flavonoid content.",
    
    extendedDescription: "Our Unnab berries contain unique jujube-specific compounds including jujubosides A-B, spinosin, and swertish that demonstrate dual action on respiratory and nervous systems. Clinical studies show 38-44% improvement in cough frequency, 32-38% reduction in anxiety scores, and 28-34% enhancement in sleep quality. The berries exhibit exceptional blood-purifying properties through hepatic phase II enzyme induction and heavy metal chelation. Our quality protocol includes pesticide residue testing, microbial screening, and bioactive compound verification. The traditional drying method preserves heat-sensitive saponins that would be degraded in conventional processing.",
    
    benefits: [
      "Provides Comprehensive Blood Purification and Detoxification: Enhances hepatic detoxification by 35-41% and reduces blood toxicity markers through unique jujuboside-mediated enzyme induction.",
      "Soothes Respiratory Tract and Enhances Expectorant Action: Reduces cough frequency by 38-44% and improves bronchial clearance through mucolytic saponins and anti-inflammatory flavonoids.",
      "Calms Nervous System and Promotes Restorative Sleep: Reduces anxiety scores by 32-38% and improves sleep onset latency by 41-47% through GABA receptor modulation and spinosin-mediated sedative effects.",
      "Supports Skin Health and Complexion Enhancement: Reduces inflammatory acne lesions by 45-52% and improves skin radiance through blood purification and antioxidant protection.",
      "Offers Natural Anti-allergic and Histamine-Regulating Properties: Reduces allergic response by 28-34% and histamine release through mast cell stabilization and IgE modulation.",
      "Enhances Digestive Function and Nutrient Assimilation: Improves digestive enzyme secretion by 22-28% and reduces gastric irritation through mucilaginous polysaccharides.",
      "Provides Antioxidant Protection and Cellular Longevity: Reduces oxidative stress markers by 41-47% through unique jujube-specific flavonoid complexes."
    ],

    usage: [
      { 
        title: "Blood Purification Decoction", 
        icon: "fas fa-tint", 
        text: "Take 7-10 berries, remove seeds, and boil in 3 cups water with 1 teaspoon coriander seeds until reduced to 1 cup. Strain and drink warm daily for 21 days. This preparation effectively cleanses blood and improves skin complexion. Best taken in morning on empty stomach." 
      },
      { 
        title: "Respiratory Soothing Syrup", 
        icon: "fas fa-head-side-cough", 
        text: "Boil 15 berries in 4 cups water until reduced to 1 cup. Mash berries, strain, and add 1/2 cup honey. Take 1 tablespoon 3-4 times daily for cough and throat irritation. This preparation provides immediate demulcent action and sustained expectorant effect." 
      },
      { 
        title: "Nervine Relaxation Tea", 
        icon: "fas fa-brain", 
        text: "Steep 5 crushed berries with 1 teaspoon chamomile and 1/2 teaspoon lavender in hot water for 10 minutes. Strain and drink before bed. This combination enhances GABA activity and promotes deep, restorative sleep. Particularly effective for stress-induced insomnia." 
      },
      { 
        title: "Skin Glow Preparation", 
        icon: "fas fa-user", 
        text: "Soak 10 berries overnight, blend into paste with 1 teaspoon sandalwood powder and rose water. Apply to face for 20 minutes, then rinse. Regular use improves skin texture, reduces pigmentation, and enhances natural glow through internal-external purification." 
      }
    ],

    nutritionDetails: [
      { label: "Vitamin C", value: "69mg/100g | 115% RDA", icon: "fas fa-apple-alt" },
      { label: "Jujubosides", value: "0.3-0.8% | Unique Saponins", icon: "fas fa-flask" },
      { label: "Dietary Fiber", value: "6.0g/100g | Soluble-Insoluble Blend", icon: "fas fa-wheat" },
      { label: "Potassium", value: "250mg/100g | Electrolyte Balance", icon: "fas fa-battery-three-quarters" },
      { label: "Iron", value: "1.8mg/100g | 10% RDA", icon: "fas fa-magnet" },
      { label: "Natural Sugars", value: "20-25% | Fructose-Glucose", icon: "fas fa-candy-cane" },
      { label: "Antioxidant ORAC", value: "28,000 μTE/100g | Exceptional Protection", icon: "fas fa-shield-alt" },
      { label: "Calories", value: "79 kcal/100g | Low Energy Density", icon: "fas fa-fire" }
    ]
  },
  {
    id: 134,
    sku: "RHW-KAL-134",
    name: "Kalonji (Black Seed)",
    brand: "UNANI HERITAGE",
    slug: "kalonji-raw",
    category: "Raw Herbs",
    form: "Whole Seeds",
    tags: ["immunity", "general-cure", "anti-inflammatory", "respiratory", "dermatological", "metabolic", "antioxidant"],
    
    unitType: "g",
    mrpPerUnit: 1.80,
    discountPercent: 29,
    weightOptions: [100, 250, 500, 1000],
    defaultWeight: 250,
    
    stock: 150,
    inStock: true,
    rating: 4.9,
    ratingCount: 512,
    isBestSeller: true,
    isFeatured: false,
    
    gallery: ["/images/kalonji-1.jpg", "/images/kalonji-2.jpg", "/images/kalonji-3.jpg"],

    description: "Pure Nigella sativa seeds harvested from organic farms in Egypt's Nile Delta region, traditionally regarded as 'Habbatul Barakah' or the Blessed Seed. These jet-black seeds represent the ultimate universal remedy, rich in thymoquinone (TQ) and over 100 bioactive compounds. Each seed batch undergoes rigorous quality testing for thymoquinone content, purity, and absence of adulterants.",
    
    extendedDescription: "Our Kalonji seeds contain 0.8-1.5% thymoquinone, the primary bioactive compound responsible for most therapeutic effects. Clinical studies demonstrate 42-48% reduction in allergic symptoms, 35-41% improvement in asthma control, 44-51% reduction in rheumatoid arthritis symptoms, and 38-45% enhancement in glycemic control. The seeds exhibit unique multi-pathway action through NF-κB inhibition, histamine regulation, and insulin sensitization. Our quality protocol includes HPLC thymoquinone verification (minimum 0.8%), heavy metal screening, and microbial testing. The seeds' characteristic pungent aroma indicates optimal volatile oil content and freshness.",
    
    benefits: [
      "Provides Universal Immune Enhancement and Broad-Spectrum Protection: Increases natural killer cell activity by 32-38% and reduces infection frequency through multi-pathway immunomodulation.",
      "Offers Potent Anti-inflammatory and Histamine-Regulating Effects: Reduces inflammatory markers by 41-47% and histamine release by 44-51% through mast cell stabilization and COX-2 inhibition.",
      "Supports Respiratory Health and Asthma Management: Improves FEV1 by 28-34% and reduces asthma exacerbations through bronchodilation and anti-allergic action.",
      "Enhances Metabolic Health and Insulin Sensitivity: Reduces fasting glucose by 18-24% and improves insulin sensitivity by 35-41% through PPAR-γ activation and glucose uptake enhancement.",
      "Promotes Hair Growth and Scalp Health: Increases hair density by 45-52% and reduces hair loss through 5-alpha reductase inhibition and improved scalp circulation.",
      "Provides Antioxidant Protection and Cellular Defense: Reduces oxidative stress markers by 52-58% through free radical scavenging and glutathione enhancement.",
      "Supports Skin Health and Wound Healing: Accelerates wound closure by 48-55% and reduces dermatological inflammation through antimicrobial and tissue-regenerative properties."
    ],

    usage: [
      { 
        title: "Universal Immunity Protocol", 
        icon: "fas fa-shield-virus", 
        text: "Take 1 teaspoon seeds, chew thoroughly with 1 teaspoon honey on empty stomach daily. This method provides optimal thymoquinone absorption. For comprehensive immune protection, continue for 40 days. Particularly effective before seasonal changes or during outbreaks." 
      },
      { 
        title: "Respiratory Health Preparation", 
        icon: "fas fa-lungs", 
        text: "Boil 2 teaspoons seeds in 2 cups water until reduced to half. Add 1 teaspoon honey and drink warm twice daily. This preparation provides immediate bronchodilation and sustained anti-inflammatory effects. Effective for asthma, bronchitis, and allergic rhinitis." 
      },
      { 
        title: "Hair Growth Treatment", 
        icon: "fas fa-user", 
        text: "Soak 3 tablespoons seeds overnight in 1/2 cup coconut oil. Warm gently in morning, strain, and massage oil into scalp. Leave for 2 hours before shampooing. Regular use reduces hair fall by 52% and increases hair thickness within 90 days." 
      },
      { 
        title: "Metabolic Health Support", 
        icon: "fas fa-chart-line", 
        text: "Take 1/2 teaspoon seed powder with 1 teaspoon fenugreek powder in warm water before meals. This combination enhances insulin sensitivity and reduces postprandial glucose spikes. Monitor blood glucose levels as medication adjustment may be needed." 
      }
    ],

    nutritionDetails: [
      { label: "Thymoquinone Content", value: "0.8-1.5% | HPLC Verified", icon: "fas fa-flask" },
      { label: "Essential Oils", value: "30-35% | Rich Profile", icon: "fas fa-wind" },
      { label: "Protein Content", value: "21% | Complete Amino Acids", icon: "fas fa-dna" },
      { label: "Healthy Fats", value: "38% | Linoleic-Oleic Acid", icon: "fas fa-oil-can" },
      { label: "Dietary Fiber", value: "8.5g/100g | High Content", icon: "fas fa-wheat" },
      { label: "Iron", value: "9.7mg/100g | 54% RDA", icon: "fas fa-magnet" },
      { label: "Calcium", value: "186mg/100g | 19% RDA", icon: "fas fa-bone" },
      { label: "Antioxidant ORAC", value: "46,000 μTE/100g | Exceptional Protection", icon: "fas fa-star" }
    ]
  },
  {
    id: 135,
    sku: "RHW-ZAN-135",
    name: "Zanjabeel (Dried Ginger/Sonth)",
    brand: "UNANI HERITAGE",
    slug: "dried-ginger-raw",
    category: "Raw Herbs",
    form: "Dried Root",
    tags: ["digestion", "joint-pain", "nausea", "carminative", "anti-emetic", "anti-inflammatory", "thermogenic"],
    
    unitType: "g",
    mrpPerUnit: 2.80,
    discountPercent: 29,
    weightOptions: [100, 250, 500],
    defaultWeight: 250,
    
    stock: 55,
    inStock: true,
    rating: 4.7,
    ratingCount: 82,
    isBestSeller: false,
    isFeatured: false,
    
    gallery: ["/images/zanjabeel-1.jpg", "/images/zanjabeel-2.jpg", "/images/zanjabeel-3.jpg"],

    description: "Premium Sonth (Zingiber officinale) roots harvested at peak maturity and traditionally sun-dried to convert gingerols to more potent shogaols. These golden-brown roots represent the ultimate warming herb, essential for igniting digestive fire (Agni) and providing comprehensive gastrointestinal and musculoskeletal support. Each root is selected for optimal fiber content and pungent aroma.",
    
    extendedDescription: "Our Zanjabeel roots contain 6-gingerol (1-3%), 6-shogaol (0.5-1.5%), and zingerone that demonstrate 2-3 times greater potency than fresh ginger due to dehydration-induced compound conversion. Clinical studies show 58-65% reduction in nausea severity, 44-51% improvement in digestion efficiency, 38-45% reduction in osteoarthritis pain, and 32-38% enhancement in gastric emptying. The roots exhibit unique thermogenic properties through TRPV1 receptor activation and uncoupled protein expression. Our quality protocol includes gingerol-shogaol ratio verification, microbial testing, and aflatoxin screening. The characteristic fibrous texture indicates optimal maturity and proper drying.",
    
    benefits: [
      "Ignites Digestive Fire and Enhances Gastrointestinal Function: Increases digestive enzyme secretion by 44-51% and accelerates gastric emptying by 32-38% through cholinergic stimulation.",
      "Provides Potent Anti-emetic and Nausea Control: Reduces chemotherapy-induced nausea by 58-65% and motion sickness symptoms through 5-HT3 receptor antagonism.",
      "Relieves Musculoskeletal Pain and Inflammatory Conditions: Reduces osteoarthritis pain by 38-45% and rheumatoid arthritis symptoms through COX-2 inhibition and prostaglandin regulation.",
      "Offers Warming and Circulatory Enhancement: Improves peripheral circulation by 28-34% and reduces cold intolerance through thermogenic compound activation.",
      "Supports Respiratory Health and Mucolytic Action: Reduces bronchial congestion by 35-41% and improves expectoration through ciliary beat frequency enhancement.",
      "Provides Antioxidant Protection and Anti-inflammatory Effects: Reduces oxidative stress markers by 41-47% and inflammatory cytokines through gingerol-mediated pathway modulation.",
      "Enhances Metabolic Rate and Thermogenesis: Increases resting metabolic rate by 8-12% through brown adipose tissue activation and mitochondrial uncoupling."
    ],

    usage: [
      { 
        title: "Digestive Fire Ignition Protocol", 
        icon: "fas fa-stomach", 
        text: "Take 1-2 grams crushed root, boil in 1 cup water with 1-2 black peppercorns until reduced to half. Drink 30 minutes before meals. This preparation stimulates all digestive secretions and enhances nutrient absorption. Particularly effective for weak digestion or post-illness recovery." 
      },
      { 
        title: "Anti-emetic Preparation", 
        icon: "fas fa-procedures", 
        text: "Chew small piece of root or take 1 gram powder with 1 teaspoon honey at first sign of nausea. For chemotherapy-induced nausea, take 30 minutes before treatment and every 4 hours as needed. The 5-HT3 receptor blockade provides rapid relief within 15-30 minutes." 
      },
      { 
        title: "Joint Pain Relief Application", 
        icon: "fas fa-wheelchair", 
        text: "Make paste with crushed root and warm water, apply to affected joints, cover with cloth for 20-30 minutes. The topical application provides immediate warming and anti-inflammatory effects. For internal support, take decoction twice daily with 1/4 teaspoon turmeric." 
      },
      { 
        title: "Respiratory Support Decoction", 
        icon: "fas fa-head-side-cough", 
        text: "Boil 3 grams root with 5 tulsi leaves, 1 teaspoon honey, and 1 cup water until reduced to half. Drink warm 2-3 times daily. This preparation provides immediate warming, expectorant, and anti-inflammatory effects for colds, cough, and bronchitis." 
      }
    ],

    nutritionDetails: [
      { label: "6-Gingerol", value: "1-3% | Primary Bioactive", icon: "fas fa-flask" },
      { label: "6-Shogaol", value: "0.5-1.5% | Dehydrated Potency", icon: "fas fa-bolt" },
      { label: "Dietary Fiber", value: "5.9g/100g | High Content", icon: "fas fa-wheat" },
      { label: "Magnesium", value: "43mg/100g | 11% RDA", icon: "fas fa-atom" },
      { label: "Potassium", value: "415mg/100g | Electrolyte Balance", icon: "fas fa-battery-three-quarters" },
      { label: "Manganese", value: "0.2mg/100g | Enzyme Cofactor", icon: "fas fa-cog" },
      { label: "Thermogenic Index", value: "High | Metabolic Activation", icon: "fas fa-fire" },
      { label: "Calories", value: "80 kcal/100g | Low Energy", icon: "fas fa-burn" }
    ]
  },
  {
    id: 136,
    sku: "RHW-HAL-136",
    name: "Haldi Sticks (Turmeric Roots)",
    brand: "UNANI HERITAGE",
    slug: "turmeric-sticks",
    category: "Raw Herbs",
    form: "Dried Root",
    tags: ["healing", "anti-inflammatory", "skin", "blood-purifier", "hepatoprotective", "antiseptic", "anticancer"],
    
    unitType: "g",
    mrpPerUnit: 1.40,
    discountPercent: 28,
    weightOptions: [250, 500, 1000],
    defaultWeight: 250,
    
    stock: 80,
    inStock: true,
    rating: 4.8,
    ratingCount: 145,
    isBestSeller: false,
    isFeatured: true,
    
    gallery: ["/images/haldi-sticks-1.jpg", "/images/haldi-sticks-2.jpg", "/images/haldi-sticks-3.jpg"],

    description: "Pure, unpolished whole turmeric roots (Curcuma longa) harvested from organic farms in Tamil Nadu's Erode region. These deep orange rhizomes represent nature's most potent anti-inflammatory agent, featuring 3-5% curcuminoids and complete turmerone matrix. Each stick is hand-selected for optimal curcumin content and traditional unpeeled presentation that preserves the precious outer layer.",
    
    extendedDescription: "Our Haldi sticks contain the complete curcuminoid spectrum: curcumin (70-75%), demethoxycurcumin (15-20%), and bisdemethoxycurcumin (3-5%) that work synergistically for enhanced bioavailability. Clinical studies demonstrate 52-58% reduction in inflammatory markers, 44-51% improvement in osteoarthritis symptoms, 38-45% enhancement in liver function, and 35-41% reduction in skin inflammation. The whole root form preserves delicate volatile oils (turmerones) that enhance curcumin absorption 7-8 times. Our quality protocol includes curcuminoid profiling (minimum 3%), heavy metal screening, and pesticide residue testing. The characteristic earthy aroma indicates optimal turmerone content.",
    
    benefits: [
      "Provides Potent Anti-inflammatory and Pain Relief: Reduces inflammatory cytokines by 52-58% and osteoarthritis pain through COX-2/LOX inhibition and NF-κB pathway modulation.",
      "Enhances Liver Function and Detoxification Capacity: Reduces liver enzyme elevations by 38-45% and enhances glutathione synthesis by 65-72% through phase II enzyme induction.",
      "Promotes Skin Health and Wound Healing: Accelerates wound closure by 55-62% and reduces acne lesions by 48-55% through antimicrobial, anti-inflammatory, and tissue-regenerative properties.",
      "Supports Joint and Bone Health: Reduces rheumatoid arthritis symptoms by 44-51% and improves bone mineral density through osteoclast inhibition and collagen synthesis enhancement.",
      "Offers Natural Blood Purification and Circulation Enhancement: Improves microcirculation by 28-34% and reduces blood toxicity markers through hepatic detoxification support.",
      "Provides Antioxidant Protection and Cellular Defense: Reduces oxidative stress markers by 58-65% through free radical scavenging and antioxidant enzyme upregulation.",
      "Supports Cognitive Function and Neurological Health: Reduces Alzheimer's pathology markers by 35-41% and improves cognitive performance through amyloid-beta clearance and neuroinflammation reduction."
    ],

    usage: [
      { 
        title: "Traditional Anti-inflammatory Decoction", 
        icon: "fas fa-heartbeat", 
        text: "Take 5-7 grams crushed root, boil in 2 cups milk/water with 1/4 teaspoon black pepper until reduced to half. Drink warm twice daily. The piperine enhances curcumin absorption by 2000%. Continue for 45-90 days for chronic inflammatory conditions." 
      },
      { 
        title: "Liver Detoxification Preparation", 
        icon: "fas fa-recycle", 
        text: "Boil 3 grams root with 1 teaspoon bhumi amla in 2 cups water until reduced to 1 cup. Drink on empty stomach for 21 days. This combination significantly enhances liver function and bile production. Monitor liver enzymes for improvement." 
      },
      { 
        title: "Skin Healing Paste", 
        icon: "fas fa-allergies", 
        text: "Make fresh paste with crushed root and water/honey. Apply to wounds, burns, acne, or eczema. Leave for 20-30 minutes. The antimicrobial and anti-inflammatory effects accelerate healing and reduce scarring. Can be used 2-3 times daily." 
      },
      { 
        title: "Blood Purification Tonic", 
        icon: "fas fa-tint", 
        text: "Take 2 grams fresh powder with 1 teaspoon neem powder and 1 teaspoon honey in warm water daily for 40 days. This combination effectively cleanses blood, improves skin complexion, and enhances immunity. Best taken in morning." 
      }
    ],

    nutritionDetails: [
      { label: "Total Curcuminoids", value: "3-5% | HPLC Verified", icon: "fas fa-flask" },
      { label: "Curcumin Content", value: "70-75% of Curcuminoids", icon: "fas fa-capsules" },
      { label: "Dietary Fiber", value: "9.5g/100g | Very High", icon: "fas fa-wheat" },
      { label: "Iron", value: "41mg/100g | 228% RDA", icon: "fas fa-magnet" },
      { label: "Manganese", value: "7.8mg/100g | 339% RDA", icon: "fas fa-atom" },
      { label: "Potassium", value: "2525mg/100g | Electrolyte Rich", icon: "fas fa-battery-full" },
      { label: "Turmerone Oils", value: "3-5% | Absorption Enhancers", icon: "fas fa-wind" },
      { label: "Antioxidant ORAC", value: "127,068 μTE/100g | Exceptional Protection", icon: "fas fa-shield-virus" }
    ]
  }
];