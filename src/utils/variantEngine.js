/**
 * Universal Dynamic Variant Engine
 * Derives interactive selectable attribute groups, swatches, compatibility rules,
 * and dynamic image/model/specification overrides exclusively from actual catalogue data.
 */

const SWATCH_HEX_MAP = {
  // Standard Wire & General Colours
  red: '#DC2626',
  rd: '#DC2626',
  blue: '#2563EB',
  bl: '#2563EB',
  'ice blue': '#93C5FD',
  'matte blue': '#1D4ED8',
  yellow: '#FACC15',
  yl: '#FACC15',
  green: '#16A34A',
  gr: '#16A34A',
  black: '#111827',
  'matte black': '#18181B',
  'sparkle black': '#1F2937',
  'pearl black glass': '#0F172A',
  white: '#F8FAFC',
  'polar white': '#FFFFFF',
  'frost white': '#F1F5F9',
  'glossy white': '#FFFFFF',
  'snow white': '#FFFFFF',
  'white ral 9003': '#F8FAFC',
  'white / ral 9003': '#F8FAFC',
  grey: '#6B7280',
  gray: '#6B7280',
  'grey (gy)': '#6B7280',
  'cloud grey': '#CBD5E1',
  'charcoal grey': '#374151',
  'coke grey': '#4B5563',
  'volcanic grey': '#334155',
  'warm grey': '#9CA3AF',
  'pristine grey': '#94A3B8',
  'silver grey': '#94A3B8',
  'dark grey': '#374151',
  'mountain grey': '#64748B',
  'stone grey': '#78716C',
  'magnesium grey': '#71717A',
  'matte anthracite': '#27272A',
  'orange (eo)': '#EA580C',
  pink: '#EC4899',
  pk: '#EC4899',

  // Fan & Modular Switch Premium Finishes
  'tangerine brown': '#9A3412',
  'truffle brown': '#5C3A21',
  'caramel brown': '#854D0E',
  'champagne brown': '#A16207',
  'crème latte': '#D6C7B2',
  'creme latte': '#D6C7B2',
  'sandy beige': '#D6B88D',
  'dune gold': '#D4AF37',
  'flame gold': '#CA8A04',
  'platinum gold': '#EAB308',
  'champagne gold': '#C8A96A',
  'wine gold': '#881337',
  'metal gold hairline': '#B48A3E',
  'antique bronze': '#78350F',
  bronze: '#854D0E',
  'silver bronze': '#A8A29E',
  'satin silver': '#CBD5E1',
  'frosted silver': '#E2E8F0',
  'metal rhodium': '#94A3B8',
  'dark olive': '#3F6212',
  'ash wood': '#B59E82',
  'oak wood': '#9C6B3B',
  'light wood': '#C49A6C',
  'dark wood': '#5C4033',
  'truffle wood': '#6B4423',
  'honeymaple wood': '#B4763E',
  'black honeymaple wood': '#3E2723',
  rosewood: '#7F1D1D',
  oakwood: '#9C6B3B',
  teakwood: '#9A5B25',
  'sand silver': '#CBD5E1',
  'coffee brown': '#4E342E',
  amber: '#D97706',
  'smoke grey': '#64748B',
  'smoke gray': '#64748B',
  clear: '#F1F5F9',
  'aqua glass': '#67E8F9',

  // Colour Temperature (CCT) Indicators
  wh: '#EFF6FF',
  '6k': '#EFF6FF',
  '6500k': '#EFF6FF',
  nw: '#FEFCE8',
  '4k': '#FEFCE8',
  '4000k': '#FEFCE8',
  ww: '#FDE68A',
  '3k': '#FDE68A',
  '3000k': '#FDE68A',
};

const CCT_SUMMARY_LABELS = {
  WH: 'White',
  WW: 'Warm White',
  NW: 'Neutral White',
  '6K': 'Cool White (6000K)',
  '4K': 'Neutral White (4000K)',
  '3K': 'Warm White (3000K)',
  '3-IN-1': '3-in-1 CCT',
  RGB: 'RGB',
  BL: 'Blue LED',
  GR: 'Green LED',
  YL: 'Yellow LED',
  RD: 'Red LED',
  PK: 'Pink LED',
};

export function getColorSwatchStyle(label) {
  if (!label) return null;
  const normalized = String(label).trim().toLowerCase();
  if (SWATCH_HEX_MAP[normalized]) return SWATCH_HEX_MAP[normalized];
  // Match partial known words (e.g., 'Antique Copper Brown')
  for (const [key, hex] of Object.entries(SWATCH_HEX_MAP)) {
    if (key.length > 3 && normalized.includes(key)) return hex;
  }
  return null;
}

export function formatOptionDisplayLabel(label) {
  return String(label || '').trim();
}

export function formatSummaryValueLabel(label) {
  const s = String(label || '').trim();
  return CCT_SUMMARY_LABELS[s.toUpperCase()] || s;
}

const VASURA_COLOR_CODE_MAP = {
  Red: 'RD',
  Yellow: 'YL',
  Blue: 'BL',
  Green: 'GR',
  Black: 'BK',
};

function parseKeiWireVariants(variants) {
  if (!Array.isArray(variants) || variants.length === 0) return null;
  const parsed = [];
  for (const entry of variants) {
    const m = String(entry).match(/^([\d.]+\s*sq\s*mm)\s*\(([^)]+)\)$/i);
    if (!m) return null;
    const rawSize = m[1].replace(/\s*sq\s*mm/i, ' SQMM').replace(/\s+/g, ' ').trim();
    const details = m[2].trim();
    const erpMatch = details.match(/\b(1C[\d.]+[A-Z0-9]+)\b/);
    const ampMatch = details.match(/(\d+(?:A)?(?:\/\d+A)?)/i);
    parsed.push({
      value: rawSize,
      label: rawSize,
      sublabel: details,
      modelOverride: erpMatch ? erpMatch[1] : undefined,
      specsOverride: {
        dimensions: `${rawSize} • ${details}`,
        powerConsumption: `Up to 1100V • ${details}`,
        wattage: ampMatch ? `${rawSize} (${ampMatch[1]})` : rawSize,
      },
    });
  }
  return parsed.length > 0 ? parsed : null;
}

function parseVasuraLengthVariants(variants) {
  if (!Array.isArray(variants) || variants.length === 0) return null;
  const isLengthList = variants.every((v) => /\b(45|90|100|180|200|300)\s*MTR\b/i.test(String(v)));
  if (!isLengthList) return null;
  return variants.map((v) => {
    const str = String(v).trim();
    const lenMatch = str.match(/\b(\d+\s*MTR)\b/i);
    const val = lenMatch ? lenMatch[1].toUpperCase() : str;
    return {
      value: val,
      label: val,
      sublabel: str !== val ? str : undefined,
      specsOverride: {
        dimensions: str,
      },
    };
  });
}

function extractRatingsFromString(sourceStr, product) {
  if (typeof sourceStr !== 'string' || !sourceStr.includes('/')) return null;

  // Strip trailing parenthetical qualifiers like "6A / 10A / ... / 63A (1P–4P)"
  const cleaned = sourceStr.replace(/\([^)]*\)/g, '').trim();
  const rawParts = cleaned
    .split('/')
    .map((s) => s.trim())
    .filter(Boolean);

  if (rawParts.length < 2) return null;

  // Inherit trailing unit when catalog uses shorthand like "4 / 6 / 8 / 12 / 16 Way" or "40 / 63A"
  const lastPart = rawParts[rawParts.length - 1];
  const trailingUnitMatch = lastPart.match(/^\d+(?:\.\d+)?\s*(W|KW|VA|A|AX|kA|mA|Metre|M|mm|V|Way|Mod)\b/i);
  const trailingUnit = trailingUnitMatch ? trailingUnitMatch[1] : null;
  const normalizedParts = rawParts.map((part) =>
    trailingUnit && /^\d+(?:\.\d+)?$/.test(part)
      ? `${part}${['W', 'A', 'AX', 'kA', 'mA', 'V', 'M'].includes(trailingUnit) ? trailingUnit : ` ${trailingUnit}`}`
      : part
  );

  // Skip heterogeneous descriptive summaries
  const isUnitRatingsList = normalizedParts.every((p) =>
    /^(?:\d+(?:\.\d+)?\s*(?:W|KW|VA|A|AX|kA|mA|Metre|M|mm|V|Way|Mod)(?:\s*\S*)?)$/i.test(p)
  );
  if (!isUnitRatingsList) return null;

  const isAmps = normalizedParts.some((p) => /\d+\s*(?:A|AX)$/i.test(p));
  const isWays = normalizedParts.every((p) => /Way$/i.test(p));
  const isSensitivity = normalizedParts.every((p) => /\bmA$/i.test(p));
  const isLength = normalizedParts.every((p) => /(?:Metre|M|mm)$/i.test(p));

  const label = isSensitivity
    ? 'Sensitivity'
    : isAmps
    ? 'Ampere Rating'
    : isWays
    ? 'Way Configuration'
    : isLength
    ? 'Length / Size'
    : 'Wattage';

  const key = isSensitivity
    ? 'sensitivity'
    : isAmps
    ? 'ampereRating'
    : isWays
    ? 'ways'
    : isLength
    ? 'size'
    : 'wattage';

  const dimParts =
    typeof product.dimensions === 'string' && product.dimensions.includes('/')
      ? product.dimensions
          .replace(/\([^)]*\)/g, '')
          .split('/')
          .map((s) => s.trim())
          .filter(Boolean)
      : [];

  const modelParts =
    typeof product.modelNumber === 'string' && product.modelNumber.includes('/')
      ? product.modelNumber.split('/').map((s) => s.trim()).filter(Boolean)
      : [];

  const prefixRangeMatch =
    typeof product.modelNumber === 'string'
      ? product.modelNumber.match(/^([A-Z0-9-]+?-)(\d+W)\s*(?:to|–|-|\/)\s*(\d+W)$/i)
      : null;

  const options = normalizedParts.map((val, idx) => {
    let modelOverride;
    if (modelParts.length === normalizedParts.length) {
      if (idx === 0) {
        modelOverride = modelParts[0];
      } else {
        const basePrefixMatch = modelParts[0].match(/^(.+-)[^-]+$/);
        modelOverride =
          basePrefixMatch && /^[0-9A-Za-z.+-]+$/.test(modelParts[idx]) && modelParts[idx].length <= 8
            ? `${basePrefixMatch[1]}${modelParts[idx]}`
            : modelParts[idx];
      }
    } else if (prefixRangeMatch) {
      modelOverride = `${prefixRangeMatch[1]}${val.replace(/\s+/g, '')}`;
    }

    let dimOverride;
    if (dimParts.length === normalizedParts.length) {
      const unitSuffix = /\bmm\b/i.test(product.dimensions) && !/\bmm\b/i.test(dimParts[idx]) ? ' mm' : '';
      dimOverride = `${dimParts[idx]}${unitSuffix}`;
    }

    return {
      value: val,
      label: val,
      modelOverride,
      specsOverride: dimOverride
        ? { dimensions: dimOverride, wattage: val }
        : { wattage: val },
    };
  });

  const canonicalWatt = String(product.wattage || '').trim().toLowerCase();
  const matchedWattDefault = options.find((o) => o.value.toLowerCase() === canonicalWatt)?.value;

  return {
    key,
    label,
    defaultValue: matchedWattDefault,
    displayType: options.length > 7 ? 'select' : 'buttons',
    options,
  };
}

function parseDelimitedWattageOrRating(product) {
  const rawOpts = Array.isArray(product.wattageOptions)
    ? product.wattageOptions.join(' / ')
    : product.wattageOptions;
  return (
    extractRatingsFromString(rawOpts, product) ||
    extractRatingsFromString(product.wattage, product)
  );
}

function parseSwitchgearPoles(product) {
  if (product.collectionCategory !== 'Switch Gears') return null;
  const searchPool = `${product.name || ''} ${product.wattageOptions || ''} ${product.wattage || ''}`;

  let poles = [];
  if (/\b1P\s*\/\s*2P\s*\/\s*3P\s*\/\s*4P\b/i.test(searchPool) || /\b1P\s*[–-]\s*4P\b/i.test(searchPool)) {
    poles = ['1P', '2P', '3P', '4P'];
  } else if (/\b2P\s*(?:&|\/)\s*4P\b/i.test(searchPool)) {
    poles = ['2P', '4P'];
  } else if (/2\s*Pole,\s*3\s*Pole\s*(?:&|and)\s*4\s*Pole/i.test(searchPool)) {
    poles = ['2P', '3P', '4P'];
  } else if (/Double\s*Pole,\s*Three\s*Pole\s*(?:&|and)\s*Four\s*Pole/i.test(searchPool)) {
    poles = ['2P (DP)', '3P (TP)', '4P (FP)'];
  } else if (/\b1P\+N\s*(?:&|\/)\s*3P\+N\b/i.test(searchPool)) {
    poles = ['1P+N', '3P+N'];
  } else if (/2P\+E,\s*3P\+E,\s*3P\+N\+E/i.test(searchPool)) {
    poles = ['2P+E', '3P+E', '3P+N+E'];
  } else if (/\b3P\s*\/\s*4P\b/i.test(searchPool)) {
    poles = ['3P', '4P'];
  } else if (/SPN.*TPN|SPN,\s*TPN/i.test(searchPool)) {
    poles = ['SP&N', 'TP&N'];
  }

  if (poles.length < 2) return null;
  return {
    key: 'poles',
    label: 'Poles / Phase Config',
    displayType: 'buttons',
    options: poles.map((val) => ({
      value: val,
      label: val,
      specsOverride: { poleType: val },
    })),
  };
}

function parseSensitivityGroup(product) {
  if (product.collectionCategory !== 'Switch Gears') return null;
  const searchPool = `${product.wattageOptions || ''} ${product.wattage || ''}`;
  if (/30mA\s*\/\s*100mA\s*\/\s*300mA/i.test(searchPool) || /30\/100\/300mA/i.test(searchPool)) {
    return {
      key: 'sensitivity',
      label: 'Earth Leakage Sensitivity',
      displayType: 'buttons',
      options: ['30mA', '100mA', '300mA'].map((v) => ({ value: v, label: v })),
    };
  }
  return null;
}

function parseFanSweepSizes(product) {
  if (product.collectionCategory !== 'Fans') return null;
  const src = `${product.dimensions || ''} ${product.wattageOptions || ''}`;
  const m = src.match(/(\d+(?:\s*\/\s*\d+)+)\s*mm/i);
  if (!m) return null;
  const sizes = m[1]
    .split('/')
    .map((s) => `${s.trim()} mm`)
    .filter(Boolean);
  if (sizes.length < 2) return null;
  return {
    key: 'sweepSize',
    label: 'Sweep Size',
    displayType: 'buttons',
    options: sizes.map((sz) => ({
      value: sz,
      label: sz,
      specsOverride: { dimensions: `${sz} Sweep` },
    })),
  };
}

function parseShapeOrThickness(product) {
  const nameAndCode = `${product.name || ''} ${product.modelNumber || ''}`;
  if (/\(Round\s*\/\s*Square\)/i.test(nameAndCode) || /-RD\s*\/\s*SQ/i.test(nameAndCode)) {
    const baseCode = String(product.modelNumber || '').replace(/-RD\s*\/\s*SQ/i, '');
    return {
      key: 'shape',
      label: 'Shape',
      displayType: 'buttons',
      options: [
        { value: 'Round', label: 'Round', modelOverride: baseCode ? `${baseCode}-RD` : undefined },
        { value: 'Square', label: 'Square', modelOverride: baseCode ? `${baseCode}-SQ` : undefined },
      ],
    };
  }
  if (/0\.8mm\s*(?:&|\/)\s*1\.0mm\s*Thickness/i.test(product.wattageOptions || '')) {
    return {
      key: 'thickness',
      label: 'Sheet Thickness',
      displayType: 'buttons',
      options: ['0.8 mm', '1.0 mm'].map((v) => ({ value: v, label: v })),
    };
  }
  const modMatch = String(product.wattageOptions || '').match(/(\d+(?:\/\d+)+)\s*Module/i);
  if (modMatch) {
    const mods = modMatch[1].split('/').map((m) => `${m.trim()}M`);
    return {
      key: 'modules',
      label: 'Module Size',
      displayType: mods.length > 6 ? 'select' : 'buttons',
      options: mods.map((v) => ({ value: v, label: v })),
    };
  }
  return null;
}

/**
 * Derive product-specific compatibility constraints strictly for multi-option
 * products with known catalog rules.
 */
function buildCompatibilityChecker(product) {
  if (product.id === 'sch-easy9-spd-type2') {
    return (key, val, selections) => {
      if (key === 'breakingCapacity' && val === '45 kA Imax' && selections.poles === '1P+N') {
        return '45kA SPD is only available in 3P+N';
      }
      if (key === 'poles' && val === '1P+N' && selections.breakingCapacity === '45 kA Imax') {
        return '1P+N SPD is rated for 20kA only';
      }
      return null;
    };
  }
  if (product.id === 'sch-easy9-mcb-c-10ka') {
    return (key, val, selections) => {
      if (key === 'ampereRating' && val === '63A' && selections.curve === 'B Curve') {
        return 'B Curve Easy9 MCB covers 6A – 40A only';
      }
      if (key === 'curve' && val === 'B Curve' && (selections.ampereRating === '63A' || selections.poles === '3P' || selections.poles === '4P')) {
        return 'B Curve 10kA is available in 1P / 2P up to 40A';
      }
      if (key === 'poles' && (val === '3P' || val === '4P') && selections.curve === 'B Curve') {
        return 'B Curve is available in 1P & 2P only';
      }
      return null;
    };
  }
  if (product.id === 'lk-dy-mccb') {
    return (key, val, selections) => {
      if (key === 'frame' && val.startsWith('DY125U') && selections.ampereRating === '160A – 250A') {
        return 'DY125U frame supports 16A – 125A';
      }
      if (key === 'frame' && val.startsWith('DY250U1') && selections.ampereRating === '16A – 125A') {
        return 'DY250U1 frame supports 160A – 250A';
      }
      if (key === 'ampereRating' && val === '160A – 250A' && selections.frame?.startsWith('DY125U')) {
        return 'Select DY250U1 frame for 160A – 250A';
      }
      if (key === 'ampereRating' && val === '16A – 125A' && selections.frame?.startsWith('DY250U1')) {
        return 'Select DY125U frame for 16A – 125A';
      }
      return null;
    };
  }
  return null;
}

function getSpecialModelGroups(product) {
  if (product.id === 'sch-easy9-mcb-c-10ka') {
    return [
      {
        key: 'curve',
        label: 'Tripping Curve',
        displayType: 'buttons',
        options: [
          { value: 'C Curve', label: 'C Curve (6A–63A)', modelOverride: 'EZ9F71106 – EZ9F71463', imageIndex: 0 },
          { value: 'B Curve', label: 'B Curve (6A–40A)', modelOverride: 'EZ9F21106 – EZ9F21240', imageIndex: 1 },
        ],
      },
    ];
  }
  if (product.id === 'sch-easy9-spd-type2') {
    return [
      {
        key: 'breakingCapacity',
        label: 'Discharge Capacity',
        displayType: 'buttons',
        options: [
          { value: '20 kA Imax', label: '20kA Imax' },
          { value: '45 kA Imax', label: '45kA Imax', modelOverride: 'EZ9L33745' },
        ],
      },
    ];
  }
  if (product.id === 'lk-dy-mccb') {
    return [
      {
        key: 'frame',
        label: 'MCCB Frame Series',
        displayType: 'buttons',
        options: [
          { value: 'DY125U (16–125A)', label: 'DY125U (16–125A)', modelOverride: 'EM90983OOBO', imageIndex: 0 },
          { value: 'DY250U1 (160–250A)', label: 'DY250U1 (160–250A)', modelOverride: 'CM98196OOPO', imageIndex: 1 },
        ],
      },
      {
        key: 'ampereRating',
        label: 'Ampere Range',
        displayType: 'buttons',
        options: [
          { value: '16A – 125A', label: '16A – 125A' },
          { value: '160A – 250A', label: '160A – 250A' },
        ],
      },
    ];
  }
  return [];
}

/**
 * Extract structured selectable variant schema for ANY product.
 */
export function extractProductVariantSchema(product) {
  if (!product) return { groups: [], checkDisabled: null };
  if (product.isSingleSku) return { groups: [], checkDisabled: null };
  const groups = [];

  // 1. Cable / Wire Colour Swatches (Vasura colourImages OR KEI availableColors)
  if (product.colorImages && typeof product.colorImages === 'object') {
    const baseModel = String(product.modelNumber || '');
    const entries = Object.entries(product.colorImages);
    groups.push({
      key: 'color',
      label: 'Cable Colour',
      displayType: 'swatch',
      defaultValue: product.color || entries[0]?.[0],
      options: entries.map(([cName, cUrl]) => {
        const code = VASURA_COLOR_CODE_MAP[cName];
        const modelOverride =
          code && /^VAS-FR-[A-Z]{2}-\d+$/.test(baseModel)
            ? baseModel.replace(/^VAS-FR-[A-Z]{2}-/, `VAS-FR-${code}-`)
            : undefined;
        return {
          value: cName,
          label: cName,
          swatchHex: getColorSwatchStyle(cName),
          imageUrl: cUrl,
          modelOverride,
          specsOverride: { color: cName },
        };
      }),
    });
  } else if (Array.isArray(product.availableColors) && product.availableColors.length > 1) {
    groups.push({
      key: 'color',
      label: 'Cable Colour',
      displayType: 'swatch',
      options: product.availableColors.map((cName) => ({
        value: cName,
        label: cName,
        swatchHex: getColorSwatchStyle(cName),
        specsOverride: { color: cName },
      })),
    });
  }

  // 2. KEI SQMM Wire Size (extracts ERP Item Code, Strand & Ampacity per size)
  const keiSizes = parseKeiWireVariants(product.variants);
  if (keiSizes) {
    groups.push({
      key: 'wireSize',
      label: 'Wire Size (SQMM)',
      displayType: keiSizes.length > 6 ? 'select' : 'buttons',
      options: keiSizes,
    });
  }

  // 3. Vasura Length Variants
  const vasuraLengths = parseVasuraLengthVariants(product.variants);
  if (vasuraLengths) {
    groups.push({
      key: 'length',
      label: 'Coil Length',
      displayType: 'buttons',
      defaultValue: product.cableLength || vasuraLengths[0]?.value,
      options: vasuraLengths,
    });
  }

  // 4. Special multi-rule Switchgear Groups (Curves / MCCB Frames / SPD discharge)
  for (const sgGroup of getSpecialModelGroups(product)) {
    groups.push(sgGroup);
  }

  // 5. Fan Sweep Size (when multiple sweeps exist)
  const fanSweep = parseFanSweepSizes(product);
  if (fanSweep) groups.push(fanSweep);

  // 6. Shape or Sheet Thickness
  const shapeOrThick = parseShapeOrThickness(product);
  if (shapeOrThick) groups.push(shapeOrThick);

  // 7. Wattage / Ampere Rating / Way Configuration (slash-delimited lists)
  const ratingOrWatt = parseDelimitedWattageOrRating(product);
  if (ratingOrWatt) groups.push(ratingOrWatt);

  // 8. Switchgear Poles & Earth-Leakage Sensitivity
  const polesGroup = parseSwitchgearPoles(product);
  if (polesGroup) groups.push(polesGroup);

  const sensGroup = parseSensitivityGroup(product);
  if (sensGroup) groups.push(sensGroup);

  // 9. Remaining Variants Array (Fan Finishes, LED CCTs, Modular Switch Finishes, Submersible Grades, Multicore Sizes)
  if (
    !keiSizes &&
    !vasuraLengths &&
    Array.isArray(product.variants) &&
    product.variants.length > 0
  ) {
    let cleanVariants = product.variants.map((v) => String(v).trim()).filter(Boolean);
    if (cleanVariants.length === 1 && cleanVariants[0].includes('/')) {
      const slashParts = cleanVariants[0].split('/').map((s) => s.trim()).filter(Boolean);
      const isCleanVariantList =
        slashParts.length >= 2 &&
        slashParts.every(
          (p) =>
            p.length <= 28 &&
            (Boolean(CCT_SUMMARY_LABELS[p.toUpperCase()]) || Boolean(getColorSwatchStyle(p)))
        );
      if (isCleanVariantList) {
        cleanVariants = slashParts;
      }
    }

    // Avoid duplicating single non-variant defaults like 'White RAL 9003' or single combined '6K+3K+4K' if only 1
    if (cleanVariants.length > 1) {
      const images = Array.isArray(product.images) ? product.images : [];
      const hasColorSwatches = cleanVariants.some((v) => Boolean(getColorSwatchStyle(v)));
      const isProtection = cleanVariants.every((v) => /IP\d{2}/i.test(v));
      const isCct = cleanVariants.every((v) => Boolean(CCT_SUMMARY_LABELS[v.toUpperCase()]));
      const isCoreSize = cleanVariants.some((v) => /\d+C\s*[×x]/i.test(v));

      let label = 'Variant';
      let key = 'variant';
      if (product.collectionCategory === 'Fans') {
        label = 'Finish';
        key = 'finish';
      } else if (isCct) {
        label = 'Colour';
        key = 'cct';
      } else if (isProtection) {
        label = 'Protection Rating';
        key = 'protection';
      } else if (isCoreSize) {
        label = 'Cores & Size';
        key = 'cableSpec';
      } else if (hasColorSwatches) {
        label = product.collectionCategory === 'Lights' ? 'Colour' : 'Finish / Colour';
        key = 'finish';
      } else if (product.subcategoryId === 'submersible-cables') {
        label = 'Grade & Packing';
        key = 'variant';
      }

      groups.push({
        key,
        label,
        isCctGroup: isCct,
        displayType: isCct
          ? 'buttons'
          : hasColorSwatches
          ? 'swatch'
          : cleanVariants.length > 7
          ? 'select'
          : 'buttons',
        options: cleanVariants.map((val, idx) => {
          const swatchHex = hasColorSwatches ? getColorSwatchStyle(val) : null;
          const summaryName = formatSummaryValueLabel(val);
          // Link Fan / Switch finish index to gallery photo when images array aligns cleanly
          const linkGallery =
            (product.collectionCategory === 'Fans' || product.categoryId === 'switches-fittings') &&
            images.length >= cleanVariants.length;
          return {
            value: val,
            label: formatOptionDisplayLabel(val),
            summaryLabel: summaryName,
            tooltip: summaryName !== val ? `${val} — ${summaryName}` : val,
            swatchHex,
            imageIndex: linkGallery ? idx : undefined,
            imageUrl: linkGallery ? images[idx] : undefined,
            specsOverride: swatchHex && !isCct ? { finish: val } : { color: summaryName },
          };
        }),
      });
    }
  }

  // Place Colour / CCT / Finish options before Wattage on Lighting & Fans (matches Select Colour -> Select Wattage UX)
  const sortedGroups =
    product.collectionCategory === 'Lights' || product.collectionCategory === 'Fans'
      ? [
          ...groups.filter((g) => ['cct', 'color', 'finish'].includes(g.key)),
          ...groups.filter((g) => !['cct', 'color', 'finish'].includes(g.key)),
        ]
      : groups;

  return {
    groups: sortedGroups,
    checkDisabled: buildCompatibilityChecker(product),
  };
}

/**
 * Default selections for collection cards (or optional defaults where unambiguously pre-selected)
 */
export function getInitialSelections(product, schema, { preferDefaults = false } = {}) {
  const initial = {};
  for (const group of schema.groups) {
    if (group.options.length === 1) {
      initial[group.key] = group.options[0].value;
    } else if (group.defaultValue && group.options.some((o) => o.value === group.defaultValue)) {
      initial[group.key] = group.defaultValue;
    } else if (preferDefaults && group.options.length > 0) {
      // Pick first option that isn't disabled by already-selected values
      const validOpt = group.options.find(
        (opt) => !(schema.checkDisabled && schema.checkDisabled(group.key, opt.value, initial))
      );
      if (validOpt) initial[group.key] = validOpt.value;
    }
  }
  return initial;
}

/**
 * Return list of required groups whose value is missing in current selections.
 */
export function getMissingRequiredGroups(schema, selections = {}) {
  return schema.groups.filter((g) => g.options.length > 1 && !selections[g.key]);
}

/**
 * Resolve dynamic product image, modelNumber, specifications, and cart variant metadata
 * from current selections.
 */
export function resolveProductWithSelections(product, schema, selections = {}) {
  if (!product) {
    return {
      resolvedImage: null,
      resolvedModelNumber: '',
      resolvedSpecs: {},
      variantSummary: '',
      variantKey: 'default',
      selectedItemsList: [],
    };
  }

  let resolvedImage = product.image;
  let resolvedImageIndex = null;
  let resolvedModelNumber = product.modelNumber || '';
  const resolvedSpecs = {
    dimensions: product.dimensions,
    powerConsumption: product.powerConsumption,
    wattage: product.wattage,
    color: product.color,
    finish: product.finish,
    poleType: product.poleType,
  };

  const selectedItemsList = [];

  for (const group of schema.groups) {
    const val = selections[group.key];
    if (!val) continue;
    const opt = group.options.find((o) => o.value === val);
    if (!opt) continue;

    selectedItemsList.push({
      key: group.key,
      label: group.label,
      value: val,
      displayLabel: opt.label || val,
      summaryLabel: opt.summaryLabel || opt.label || val,
    });

    if (opt.imageUrl) resolvedImage = opt.imageUrl;
    if (typeof opt.imageIndex === 'number') resolvedImageIndex = opt.imageIndex;
    if (opt.modelOverride) resolvedModelNumber = opt.modelOverride;
    if (opt.specsOverride) Object.assign(resolvedSpecs, opt.specsOverride);
  }

  // Special resolved code for Schneider SPD combining Poles + Capacity
  if (product.id === 'sch-easy9-spd-type2') {
    if (selections.poles === '1P+N') resolvedModelNumber = 'EZ9L33620';
    else if (selections.poles === '3P+N' && selections.breakingCapacity === '45 kA Imax') {
      resolvedModelNumber = 'EZ9L33745';
    } else if (selections.poles === '3P+N' && selections.breakingCapacity === '20 kA Imax') {
      resolvedModelNumber = 'EZ9L33720';
    }
  }

  const variantSummary = selectedItemsList
    .map((item) => `${item.label}: ${item.summaryLabel || item.displayLabel}`)
    .join(' • ');

  const compactOrderedItems = [
    ...selectedItemsList.filter((item) => !['color', 'cct', 'finish'].includes(item.key)),
    ...selectedItemsList.filter((item) => ['color', 'cct', 'finish'].includes(item.key)),
  ];
  const compactSummary = compactOrderedItems
    .map((item) => item.summaryLabel || item.displayLabel || item.value)
    .join(' · ');

  const variantKey =
    selectedItemsList.length > 0
      ? selectedItemsList
          .slice()
          .sort((a, b) => a.key.localeCompare(b.key))
          .map((item) => `${item.key}=${item.value}`)
          .join('|')
      : 'default';

  return {
    resolvedImage,
    resolvedImageIndex,
    resolvedModelNumber,
    resolvedSpecs,
    variantSummary,
    compactSummary,
    variantKey,
    selectedItemsList,
  };
}
