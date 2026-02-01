// product-init.js (FULL REPLACEMENT – DO NOT MERGE)
import { ALL_PRODUCTS } from './all_products.js';
import { initProductPage } from './product-page.js';

/* ----------------------------------------------------
   PRODUCT NORMALIZER
   - Adds missing fields
   - Keeps existing keys untouched
   - Allows gradual migration of product objects
-----------------------------------------------------*/
function normalizeProduct(raw) {
  if (!raw || typeof raw !== 'object') return raw;

  const p = { ...raw }; // never mutate original

  /* ---------- IDENTITY ---------- */
  p.id = raw.id ?? null;
  p.sku = raw.sku ?? (raw.id ? `SKU-${raw.id}` : '');
  p.name = raw.name ?? 'Unnamed Product';
  p.slug =
    raw.slug ??
    String(p.name)
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '-')
      .replace(/[^\w-]/g, '');

  /* ---------- CATEGORY ---------- */
  p.category = raw.category ?? '';
  p.categoryHierarchy = Array.isArray(raw.categoryHierarchy)
    ? [...raw.categoryHierarchy]
    : p.category
    ? ['Products', p.category]
    : [];

  /* ---------- GALLERY ---------- */
  p.gallery = Array.isArray(raw.gallery)
    ? raw.gallery.map(img =>
        typeof img === 'string'
          ? { src: img, alt: p.name, type: 'image' }
          : { ...img, src: img.src ?? '', alt: img.alt ?? p.name }
      )
    : [];

  p.thumbnail = raw.thumbnail ?? p.gallery?.[0]?.src ?? '';

  /* ---------- VARIANTS (AUTO) ---------- */
  if (!Array.isArray(raw.variants) && Array.isArray(raw.weightOptions)) {
    p.variants = raw.weightOptions.map(w => ({
      variantId: `${p.sku}-${w}`,
      sku: `${p.sku}-${w}`,
      weight: Number(w),
      unitType: raw.unitType ?? 'g',
      mrpPerUnit: Number(raw.mrpPerUnit ?? 0),
      stock: Number(raw.stock ?? 0),
      inStock: raw.inStock ?? true,
      _auto: true
    }));
  } else {
    p.variants = Array.isArray(raw.variants) ? [...raw.variants] : [];
  }

  p.defaultVariantId =
    raw.defaultVariantId ?? p.variants?.[0]?.variantId ?? null;

  /* ---------- PRICE HELPERS ---------- */
  p.unitType = raw.unitType ?? 'g';
  p.mrpPerUnit = Number(raw.mrpPerUnit ?? 0);

  if (raw.pricePer100g == null && p.unitType === 'g') {
    p.pricePer100g = p.mrpPerUnit * 100 || null;
    p.pricePerKg = p.mrpPerUnit * 1000 || null;
  } else {
    p.pricePer100g = raw.pricePer100g ?? null;
    p.pricePerKg = raw.pricePerKg ?? null;
  }

  /* ---------- STOCK ---------- */
  p.stock =
    Number(raw.stock) ||
    p.variants.reduce((sum, v) => sum + Number(v.stock || 0), 0);
  p.inStock = raw.inStock ?? p.stock > 0;
  p.lowStockThreshold = raw.lowStockThreshold ?? 5;

  /* ---------- RATINGS ---------- */
  p.rating = raw.rating ?? null;
  p.ratingCount = raw.ratingCount ?? 0;

  /* ---------- ARRAYS NORMALIZATION ---------- */
  p.tags = Array.isArray(raw.tags) ? [...raw.tags] : [];
  p.badges = Array.isArray(raw.badges) ? [...raw.badges] : [];
  p.benefits = Array.isArray(raw.benefits) ? [...raw.benefits] : [];
  p.ingredients = Array.isArray(raw.ingredients)
    ? [...raw.ingredients]
    : [];
  p.usage = Array.isArray(raw.usage) ? [...raw.usage] : [];
  p.nutritionDetails = Array.isArray(raw.nutritionDetails)
    ? [...raw.nutritionDetails]
    : [];

  /* ---------- ATTRIBUTES ---------- */
  p.attributes = { ...(raw.attributes || {}) };

  /* ---------- NUTRITION (COMPARE SAFE) ---------- */
  p.nutritionPer100g = { ...(raw.nutritionPer100g || {}) };

  /* ---------- SEARCH / MULTI-LINGUAL ---------- */
  p.searchAliases = Array.isArray(raw.searchAliases)
    ? [...raw.searchAliases]
    : [];

  p.translations = {
    ur: raw.translations?.ur || {},
    romanUrdu: raw.translations?.romanUrdu || {}
  };

  const tokenSet = new Set();
  [p.name, p.brand, p.category, ...p.tags, ...p.searchAliases]
    .filter(Boolean)
    .forEach(v =>
      String(v)
        .toLowerCase()
        .split(/[\s,/-]+/)
        .forEach(t => t && tokenSet.add(t))
    );

  if (p.translations.ur?.name) tokenSet.add(p.translations.ur.name);
  if (p.translations.romanUrdu?.name)
    tokenSet.add(p.translations.romanUrdu.name);

  p.searchTokens = [...tokenSet];
  p.searchable = p.searchTokens.join(' ').toLowerCase();

  /* ---------- COMPARE ---------- */
  p.canCompare = raw.canCompare ?? true;
  p.compareAttributes =
    raw.compareAttributes ?? [
      'pricePer100g',
      'calories_kcal',
      'fiber_g',
      'sugar_g',
      'rating'
    ];

  /* ---------- SEO ---------- */
  p.seo = {
    metaTitle:
      raw.seo?.metaTitle ?? `${p.name}${p.brand ? ' - ' + p.brand : ''}`,
    metaDescription: raw.seo?.metaDescription ?? '',
    metaKeywords: raw.seo?.metaKeywords ?? ''
  };

  /* ---------- META ---------- */
  const now = new Date().toISOString();
  p.timestamps = {
    createdAt: raw.timestamps?.createdAt ?? now,
    updatedAt: now
  };

  p._original = raw;
  return p;
}

/* ----------------------------------------------------
   NORMALIZE ALL PRODUCTS (ONCE)
-----------------------------------------------------*/
const NORMALIZED_PRODUCTS = Array.isArray(ALL_PRODUCTS)
  ? ALL_PRODUCTS.map(normalizeProduct)
  : [];

/* ---------- DEV DEBUG ---------- */
window.__PRODUCTS = NORMALIZED_PRODUCTS;

/* ----------------------------------------------------
   RESOLVE PRODUCT FROM URL
-----------------------------------------------------*/
const params = new URLSearchParams(window.location.search);
const id = params.get('id');
const slug = params.get('slug');

let product =
  (id && NORMALIZED_PRODUCTS.find(p => String(p.id) === String(id))) ||
  (slug &&
    NORMALIZED_PRODUCTS.find(
      p => p.slug?.toLowerCase() === slug.toLowerCase()
    )) ||
  NORMALIZED_PRODUCTS[0] ||
  null;

if (!product) {
  console.error('No product found or available');
} else {
  initProductPage(product);
}
