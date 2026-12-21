import { BRANDS, CATEGORIES, DOWNLOADS, PRODUCTS, findCategoryById } from '../data/catalogue';

const BRAND_BY_ID = Object.fromEntries(BRANDS.map((b) => [b.id, b]));

const BRAND_ALIASES = {
  orient: 'orient electric aero bldc fans',
  schneider: 'schneider electric easy9 livia opale wiser pratika',
  'lauritz-knudsen': 'lauritz knudsen lk l&t lt tripper tripbox switchgear',
  luker: 'luker jv luker usa led lighting decorative',
  sturlite: 'sturlite led outdoor decorative solar street flood',
  vasura: 'vasura wires cables fr wptc submersible multicore copper',
  kei: 'kei wires cables banfire hffr zhfr conflame frlsh fr-lsh green+ homecab-fr copper',
  goldmedal:
    'goldmedal curve air aero arc aura artio arcos bella cristallo quorra grazia glassio wega a3 a5 a6 a7 switches sockets cover plates dimmer regulator usb charger',
};

export const POPULAR_SEARCHES = [
  'BLDC Fans',
  'Orient',
  'Goldmedal Switches',
  'Goldmedal Cover Plate',
  'LUKER LED',
  'Sturlite Flood Light',
  'Schneider MCB',
  'Lauritz Knudsen',
  'KEI Wires',
];

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/&/g, ' & ')
    .replace(/(\d+(?:\.\d+)?)\s*(w|kw|v|a|ka|mm|mtr|sqmm|lm|k|mah|l)\b/gi, '$1$2 $1 $2')
    .replace(/[^\w\s.+&/-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenizeQuery(raw) {
  const cleaned = String(raw || '')
    .toLowerCase()
    .replace(/[^\w\s.+&/-]+/g, ' ')
    .trim();
  if (!cleaned) return [];
  const rawTokens = cleaned.split(/\s+/).filter(Boolean);
  return rawTokens.map((t) => t.replace(/(\d+(?:\.\d+)?)\s+(w|kw|v|a|ka|mm|mtr|sqmm)/gi, '$1$2'));
}

let cachedIndexes = null;

function getSearchIndexes() {
  if (cachedIndexes) return cachedIndexes;

  const indexedBrands = BRANDS.map((b) => {
    const alias = BRAND_ALIASES[b.id] || '';
    const catNames = (b.categories || [])
      .map((cid) => findCategoryById(cid)?.name || cid)
      .join(' ');
    const haystack = normalizeText([b.name, b.code, b.tagline, b.description, catNames, alias].join(' '));
    return { brand: b, nameLower: b.name.toLowerCase(), haystack };
  });

  const indexedCategories = CATEGORIES.map((c) => {
    const subText = c.subcategories.map((s) => `${s.name} ${s.desc}`).join(' ');
    const haystack = normalizeText([c.name, c.shortName, c.description, c.specsCollect, subText].join(' '));
    return { category: c, nameLower: c.name.toLowerCase(), haystack };
  });

  const indexedSubcategories = CATEGORIES.flatMap((c) =>
    c.subcategories.map((s) => ({
      sub: { ...s, categoryId: c.id, categoryName: c.name },
      nameLower: s.name.toLowerCase(),
      haystack: normalizeText([s.name, s.desc, c.name, c.shortName].join(' ')),
    }))
  );

  const indexedDownloads = DOWNLOADS.map((d) => {
    const targetCat = findCategoryById(d.categoryId);
    const resolvedCategoryId = targetCat ? targetCat.id : d.categoryId;
    const haystack = normalizeText(
      [d.title, d.type, d.brand, d.category, d.summary, ...(d.highlights || [])].join(' ')
    );
    return {
      download: { ...d, resolvedCategoryId },
      titleLower: d.title.toLowerCase(),
      haystack,
    };
  });

  const indexedProducts = PRODUCTS.map((p) => {
    const cat = findCategoryById(p.categoryId);
    const sub = cat?.subcategories?.find((s) => s.id === p.subcategoryId);
    const brand = BRAND_BY_ID[p.brandId];
    const brandAlias = BRAND_ALIASES[p.brandId] || '';

    const fields = [
      p.name,
      p.modelNumber,
      p.subtitle,
      brand?.name,
      brandAlias,
      cat?.name,
      sub?.name,
      p.collectionCategory,
      p.productType,
      p.goldmedalFamily,
      p.seriesName,
      p.switchProductType,
      p.moduleSize,
      p.specLine,
      p.lightingType,
      p.sgProductType,
      p.wireType,
      p.fanSeries,
      p.fanSegment,
      p.fanUse,
      ...(p.fanFeatures || []),
      p.wattage,
      p.wattageValue,
      p.wattageOptions,
      p.powerConsumption,
      p.ipRating,
      p.lightingApp,
      p.cableSize,
      p.cableLength,
      p.sweepSize,
      p.motorTech,
      p.controllerType,
      p.speedCount,
      p.finish,
      p.color,
      ...(p.variants || []),
      p.poleType,
      p.phase,
      p.ratedCurrent,
      p.ratedVoltage,
      p.wayConfig,
      p.shortCircuitCapacity,
      p.dimensions,
      p.standards,
      p.application,
      p.overview,
      ...(p.highlights || []),
    ];

    const haystack = normalizeText(fields.filter(Boolean).join(' '));
    const nameLower = (p.name || '').toLowerCase();
    const modelLower = (p.modelNumber || '').toLowerCase();
    const brandLower = (brand?.name || '').toLowerCase();
    const catLower = (cat?.name || '').toLowerCase();

    return {
      product: p,
      brand,
      category: cat,
      haystack,
      nameLower,
      modelLower,
      brandLower,
      catLower,
    };
  });

  cachedIndexes = {
    indexedBrands,
    indexedCategories,
    indexedSubcategories,
    indexedDownloads,
    indexedProducts,
  };
  return cachedIndexes;
}

function matchesAllTokens(haystack, tokens) {
  for (let i = 0; i < tokens.length; i += 1) {
    if (!haystack.includes(tokens[i])) return false;
  }
  return true;
}

export function getProductQuickSpec(product) {
  const brand = BRAND_BY_ID[product.brandId];
  const parts = [];
  if (brand?.name) parts.push(brand.name);
  if (product.cableSize) parts.push(product.cableSize);
  if (product.cableLength) parts.push(product.cableLength);
  if (product.sweepSize) parts.push(product.sweepSize);
  if (product.wattage && !parts.includes(product.wattage)) parts.push(product.wattage);
  else if (product.wattageValue) parts.push(product.wattageValue);
  if (product.ratedCurrent) parts.push(product.ratedCurrent);
  if (product.ipRating) parts.push(product.ipRating);
  if (parts.length <= 1 && product.collectionCategory) {
    parts.push(product.collectionCategory);
  }
  return parts.slice(0, 3).join(' • ');
}

export function runSmartSearch(rawQuery) {
  const query = (rawQuery || '').trim();
  const lower = query.toLowerCase();
  const tokens = tokenizeQuery(query);

  if (!tokens.length) {
    const defaultDownloads = DOWNLOADS.map((d) => ({
      ...d,
      resolvedCategoryId: findCategoryById(d.categoryId)?.id || d.categoryId,
    }));
    return {
      query: '',
      tokens: [],
      brands: BRANDS,
      categories: CATEGORIES,
      subcategories: [],
      products: PRODUCTS,
      downloads: defaultDownloads,
      total: PRODUCTS.length + CATEGORIES.length + defaultDownloads.length + BRANDS.length,
    };
  }

  const {
    indexedBrands,
    indexedCategories,
    indexedSubcategories,
    indexedDownloads,
    indexedProducts,
  } = getSearchIndexes();

  const brands = indexedBrands.filter((entry) => matchesAllTokens(entry.haystack, tokens))
    .map((entry) => {
      let score = 0;
      if (entry.nameLower === lower) score += 120;
      else if (entry.nameLower.startsWith(lower)) score += 80;
      else if (entry.nameLower.includes(lower)) score += 45;
      tokens.forEach((t) => {
        if (entry.nameLower.includes(t)) score += 20;
      });
      return { item: entry.brand, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((x) => x.item);

  const categories = indexedCategories.filter((entry) => matchesAllTokens(entry.haystack, tokens))
    .map((entry) => {
      let score = 0;
      if (entry.nameLower === lower) score += 100;
      else if (entry.nameLower.startsWith(lower)) score += 70;
      else if (entry.nameLower.includes(lower)) score += 40;
      tokens.forEach((t) => {
        if (entry.nameLower.includes(t)) score += 15;
      });
      return { item: entry.category, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((x) => x.item);

  const subcategories = indexedSubcategories.filter((entry) => matchesAllTokens(entry.haystack, tokens))
    .map((entry) => {
      let score = 0;
      if (entry.nameLower === lower) score += 90;
      else if (entry.nameLower.includes(lower)) score += 40;
      tokens.forEach((t) => {
        if (entry.nameLower.includes(t)) score += 15;
      });
      return { item: entry.sub, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((x) => x.item);

  const products = indexedProducts.filter((entry) => matchesAllTokens(entry.haystack, tokens))
    .map((entry) => {
      let score = 0;
      if (entry.modelLower === lower || entry.nameLower === lower) score += 200;
      else if (entry.nameLower.startsWith(lower)) score += 110;
      else if (entry.nameLower.includes(lower)) score += 70;
      if (entry.modelLower.includes(lower)) score += 85;
      if (entry.brandLower.includes(lower)) score += 35;
      if (entry.catLower.includes(lower)) score += 25;

      tokens.forEach((t) => {
        if (entry.nameLower.includes(t)) score += 24;
        if (entry.modelLower.includes(t)) score += 22;
        if (entry.brandLower.includes(t)) score += 14;
        if (entry.catLower.includes(t)) score += 10;
      });

      if (entry.product.bestSeller) score += 3;
      if (entry.product.rating) score += entry.product.rating * 0.5;
      return { item: entry.product, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((x) => x.item);

  const downloads = indexedDownloads.filter((entry) => matchesAllTokens(entry.haystack, tokens))
    .map((entry) => {
      let score = 0;
      if (entry.titleLower.includes(lower)) score += 50;
      tokens.forEach((t) => {
        if (entry.titleLower.includes(t)) score += 15;
      });
      return { item: entry.download, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((x) => x.item);

  const total = products.length + categories.length + subcategories.length + brands.length + downloads.length;

  return {
    query,
    tokens,
    brands,
    categories,
    subcategories,
    products,
    downloads,
    total,
  };
}
