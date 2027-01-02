import {
  ADDED_2027_01_02_NAMES,
  PRICE_REFRESHED_2026_12_26_NAMES,
  PRICE_REFRESHED_2026_12_27_NAMES,
  PRICE_REFRESHED_2027_01_02_NAMES,
} from '../data/checkedNames';
import type { RawChairTuple } from '../data/chairs';
import type {
  ChairMetadata,
  ColumnId,
  ColumnMode,
  ComputedChair,
  ConditionCategory,
  FilterState,
  MaterialCategory,
  RatingColumnId,
  RatingRangeMap,
  SoftMeshCategory,
  WeightPreset,
} from '../types';

export const PREFERENCE_COL: ColumnId = 22;

export const FIELD_LABELS: Record<ColumnId, string> = {
  0: 'Chair',
  1: 'Fit /100',
  2: 'Price (CAD)',
  3: 'Seat / back',
  4: 'Recline',
  5: 'Lumbar',
  6: 'Arms',
  7: 'Headrest',
  8: 'Seat depth',
  9: 'Warranty',
  10: 'Adjustment',
  11: 'Gentle lumbar',
  12: 'Recline fit',
  13: 'Warranty & parts',
  14: 'Value',
  15: 'Cooling / mesh',
  16: 'Head support',
  17: 'What to check',
  18: 'Replacement parts',
  22: 'My points',
  24: 'Data %',
  25: 'Mesh cover',
  26: 'Condition',
  27: 'Availability',
  28: 'Last check',
};

export const RATING_FIELDS: readonly { col: RatingColumnId; label: string; weightIndex: number }[] = [
  { col: 10, label: 'Adjustment', weightIndex: 0 },
  { col: 11, label: 'Gentle lumbar', weightIndex: 1 },
  { col: 12, label: 'Recline fit', weightIndex: 2 },
  { col: 13, label: 'Warranty & parts', weightIndex: 3 },
  { col: 14, label: 'Value', weightIndex: 4 },
  { col: 15, label: 'Cooling / mesh', weightIndex: 5 },
  { col: 16, label: 'Head support', weightIndex: 6 },
];

export const RATING_COLUMNS: readonly RatingColumnId[] = [1, 10, 11, 12, 13, 14, 15, 16];

export const DEFAULT_WEIGHTS: readonly number[] = [8, 7, 9, 24, 6, 38, 8];

export const WEIGHT_PRESETS: readonly WeightPreset[] = [
  {
    id: 'mesh-cooling',
    label: 'Mesh & Durability',
    description: 'Default profile heavily favoring full-mesh airflow alongside warranty coverage and replacement part availability.',
    weights: [8, 7, 9, 24, 6, 38, 8],
  },
  {
    id: 'balanced',
    label: 'Balanced Ergonomics',
    description: 'Balanced priority across ergonomics, warranty/parts coverage, cooling, and price.',
    weights: [15, 13, 14, 26, 10, 12, 10],
  },
  {
    id: 'back-posture',
    label: 'Back & Posture',
    description: 'Prioritizes gentle lumbar, adjustability, flexible recline, and long-term support.',
    weights: [16, 25, 16, 21, 8, 6, 8],
  },
  {
    id: 'commercial',
    label: 'Long-Term Durability',
    description: 'Heavily favors 10–15 yr commercial warranties, readily available replacement parts, and build quality.',
    weights: [13, 12, 12, 40, 7, 8, 8],
  },
  {
    id: 'budget',
    label: 'Budget Value',
    description: 'Emphasizes performance per dollar while still protecting against short warranties and missing parts.',
    weights: [12, 11, 11, 22, 26, 10, 8],
  },
];

export const COMPARE_ROW_COLS: readonly ColumnId[] = [
  0, 1, 2, 24, 26, 27, 3, 4, 5, 6, 7, 8, 9, 25, 18, 10, 11, 12, 13, 14, 15, 16, 17, 28,
];

export const RENAMED_CHAIRS: ReadonlyMap<string, string> = new Map([
  ['Autonomous ErgoChair Pro', 'Autonomous ErgoChair Pro · Foam'],
  ['Autonomous ErgoChair Ultra 2', 'Autonomous ErgoChair Ultra 2 · No headrest'],
]);

const PRICE_CHECKED_CHAIRS = new Set([
  'Staples Hyken',
  'Hinomi X2 Pro',
  'IKEA STYRSPEL',
  'SIHOO M57',
]);

const SPECS_CHECKED_CHAIRS = new Set([
  'FlexiSpot C7 Pro Max',
  'Branch Aire',
  'Desky Vanguard Gaming Chair',
  'Hinomi H2 Pro',
  'SIHOO M57',
  'Sihoo Doro C300 Pro',
  'Sihoo Doro C300 Pro V2',
  'Hinomi Q2',
  'Staples Hyken',
  'HBADA E3 Air',
  'Autonomous ErgoChair Pro · Cool Mesh',
  'Desky Contourra',
  'MotionGrey SpaceMesh',
  'ergoCentric tCentric All Mesh',
  'ProtoArc EC300',
  'Sunaofe Trace',
]);

const ADJUSTABLE_HEADREST_OVERRIDE = new Set([
  'IKEA STYRSPEL',
  'IKEA JÄRVFJÄLLET',
  'Desky Vanguard Gaming Chair',
  'Razer Fujin Pro',
  'Humanscale Freedom Headrest',
  'Autonomous ErgoChair Ultra 2 · With headrest',
  'X-Chair X2 K-Sport · floor model',
  'AnthroDesk Ergonomic High-Back',
  'Costway Adaptive Mesh · folding arms',
  'Costway High Back Mesh Swivel',
  'Moustache 6D Arms · MOFC-EQ-9029H',
  'Moustache High Back Flip-Up · MOFC-1366F-G2',
  'Techno High Back · 95340',
  'OdinLake L3 · FlexBreath',
  'OdinLake O3 · Ergo Butterfly 753',
  'FlexiSpot BS14',
  'Secretlab ATLAS · NEO Leatherette',
  'Secretlab ATLAS · SoftWeave Plus',
  'Secretlab ATLAS+ · NanoGen',
]);

const SOFT_MESH_MAP: ReadonlyMap<string, { category: Exclude<SoftMeshCategory, ''>; note: string }> =
  new Map([
    [
      'Hinomi H2 Pro',
      { category: 'Flocked / velvet', note: 'AirDuroy™ chenille-flocked hybrid mesh' },
    ],
    [
      'Hinomi Q2',
      { category: 'Flocked / velvet', note: 'AirDuroy™ chenille-flocked hybrid mesh' },
    ],
    [
      'SIHOO Doro S300',
      { category: 'Flocked / velvet', note: 'Italian velvet + DuPont TPEE cloud mesh' },
    ],
    [
      'Boulies EP460',
      { category: 'Flocked / velvet', note: 'Airy chenille hybrid mesh seat & back' },
    ],
    [
      'AndaSeat X-Air',
      { category: 'Flocked / velvet', note: 'Mesh-flannel weave' },
    ],
    [
      'AndaSeat X-Air Mega',
      { category: 'Flocked / velvet', note: 'Mesh-flannel weave' },
    ],
    [
      'Branch Ergonomic Chair Lite',
      { category: 'Flocked / velvet', note: 'Flocked super-soft yarn mesh back (foam seat)' },
    ],
    [
      'Steelcase Karman High Back',
      { category: 'Soft knit / textile', note: 'Intermix soft woven performance textile' },
    ],
    [
      'Steelcase Karman · Standard',
      { category: 'Soft knit / textile', note: 'Intermix soft woven performance textile' },
    ],
    [
      'Vitra Physix',
      { category: 'Soft knit / textile', note: 'TrioKnit / FleeceNet continuous knitted sling' },
    ],
    [
      'Humanscale Diffrient World',
      { category: 'Soft knit / textile', note: 'Form-Sensing tri-panel textile mesh' },
    ],
    [
      'Humanscale World One',
      { category: 'Soft knit / textile', note: 'Form-Sensing tri-panel textile mesh' },
    ],
    [
      'X-Chair X2 K-Sport · floor model',
      { category: 'Soft knit / textile', note: 'K-Sport knitted advanced tensile mesh' },
    ],
    [
      'X-Chair X2 HMT Wide + headrest',
      { category: 'Soft knit / textile', note: 'K-Sport knitted advanced tensile mesh' },
    ],
  ]);

const datePartsFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Toronto',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export function getTorontoToday(): string {
  const parts = Object.fromEntries(
    datePartsFormatter.formatToParts(new Date()).map((p) => [p.type, p.value])
  );
  return `${parts.year}-${parts.month}-${parts.day}`;
}

export function isUnknownValue(v: string): boolean {
  return /^(Check|Verify|Varies|Unknown|Seller dependent|Unverified|—)|\?/.test(v);
}

/**
 * Smooth piecewise-linear price modifier for the Value rating (no abrupt cliff jumps):
 *   <= $250 CAD -> +1.0
 *   $600 CAD    ->  0.0
 *   $1,200 CAD  -> -1.0
 *   >= $2,200   -> -2.0
 */
function computePriceModifier(cost: number): number {
  if (cost <= 250) return 1;
  if (cost <= 600) return 1 - (cost - 250) / 350;
  if (cost <= 1200) return -(cost - 600) / 600;
  if (cost <= 2200) return -1 - (cost - 1200) / 1000;
  return -2;
}

function inferMeshCover(name: string, seat: string, cover: string): string {
  if (/^ergoCentric tCentric/.test(name)) return '12 yr';
  if (/^Allsteel (Acuity|Lyric|Relate)$/.test(name)) return '12 yr';
  if (/^HON (Nucleus|Convergence)$/.test(name)) return '12 yr';
  if (
    name === 'Via Seating Genie' ||
    name === 'Neutral Posture 8000 Series' ||
    /^SitOnIt (Focus 2\.0|Torsa|Amplify|Wit)$/.test(name) ||
    name === 'Global G1 Ergo Select' ||
    name === 'Steelcase Reply Air' ||
    /^9to5 Seating (Strata|Vault)$/.test(name) ||
    /^Nightingale (CXO|IC2)/.test(name)
  ) {
    return '5 yr';
  }
  if (name === 'AIS Natick') return '3–5 yr';
  if (name === 'AIS Devens') return '3 yr';
  if (/^Autonomous ErgoChair (Pro|Ultra 2)/.test(name)) return '2 yr';
  if (/^Razer Fujin/.test(name)) return 'Up to 1 yr';
  if (name === 'ASUS ROG Destrier Core') return '1 yr';

  const hasMesh = /mesh|suspension/i.test(seat);
  if (!hasMesh) return '—';

  // Extract explicit mesh/fabric/textile warranty durations directly from warranty text
  const explicit = cover.match(/(\d+(?:–\d+)?)\s*yr[^•/]*(?:mesh|fabric|textile|upholstery)/i);
  if (explicit) return `${explicit[1]} yr`;

  // Commercial full-chair 12-15 yr mesh policies (Herman Miller, Steelcase, Haworth, Humanscale)
  if (
    /^(Herman Miller (Aeron Gaming|Aeron Remastered · new|Mirra 2|Cosm|Sayl|Lino)|Steelcase Karman|Humanscale Diffrient World|Haworth (Fern|Zody|Very|Assure|x Xbox))/.test(
      name
    ) &&
    /(12|15)\s*yr/i.test(cover)
  ) {
    const yrs = cover.match(/(12|15)\s*yr/i);
    if (yrs) return `${yrs[1]} yr`;
  }

  return '—';
}

export function computeMetadata(chair: RawChairTuple, day: string, id?: number): ChairMetadata {
  const [name, price, seat, lock, lumbar, arms, head, depth, cover, , note] = chair;
  const sale = note.includes('Sale ends Dec 25, 2026');
  const expired = sale && day > '2026-12-25';
  const [lo, hi] = price.split('–').map((s) => parseFloat(s));
  const cost = expired ? NaN : lo;
  const upper = price.endsWith('+') ? Infinity : hi !== undefined ? hi : cost;

  let condition: Exclude<ConditionCategory, ''> = 'Standard';
  if (/floor model/i.test(`${name} ${note}`)) {
    condition = 'Floor model';
  } else if (/open.box/i.test(name)) {
    condition = 'Open box';
  } else if (/refurbished/i.test(name)) {
    condition = 'Refurbished';
  } else if (/used|pre-owned/i.test(name)) {
    condition = 'Used';
  } else if (/^(Clearance)|Memory Express clearance/i.test(note)) {
    condition = 'Clearance';
  }

  const out = /out of stock|sold out/i.test(note);

  let mat: Exclude<MaterialCategory, ''> = 'Other';
  if (seat === 'Mesh') {
    mat = 'Full mesh';
  } else if (seat === 'Hybrid mesh') {
    mat = 'Hybrid mesh';
  } else if (seat === 'Suspension') {
    mat = 'Suspension';
  } else if (seat.startsWith('Mesh seat')) {
    mat = 'Mesh seat only';
  } else if (seat === 'Mesh option') {
    mat = 'Mesh option';
  } else if (/^(Padded|Foam|Fabric|Leather|Leatherette)\/mesh/i.test(seat)) {
    mat = 'Padded / mesh';
  } else if (/^(Check|Varies)/.test(seat)) {
    mat = 'Unconfirmed';
  }

  const softEntry = SOFT_MESH_MAP.get(name);
  const softMesh: SoftMeshCategory = softEntry?.category ?? '';
  const softMeshNote = softEntry?.note ?? '';

  const yes = head === 'Yes' || head === 'Atlas' || head === 'Added';
  const adjustable =
    yes &&
    (head === 'Atlas' ||
      head === 'Added' ||
      /(?:adjustable|[234]D|height.adjustable|multi-adjustable) (?:mesh )?(?:headrest|neck rest|neck cushion)|headrest (?:adjusts|moves|has|provides|travel)|height[\s/]+(?:and\s+)?(?:angle|tilt) headrest/i.test(
        note
      ) ||
      ADJUSTABLE_HEADREST_OVERRIDE.has(name));

  const meshCover = inferMeshCover(name, seat, cover);

  const uncertain = isUnknownValue(lock);
  const known = [
    Number.isFinite(cost),
    !isUnknownValue(seat) && seat !== 'Mesh option',
    !uncertain,
    !isUnknownValue(lumbar),
    !isUnknownValue(arms),
    !isUnknownValue(head),
    !isUnknownValue(depth),
    !isUnknownValue(cover) && !/check terms/i.test(cover),
  ];

  const coverage = Math.round((known.filter(Boolean).length / known.length) * 100);

  let checked = '—';
  if (ADDED_2027_01_02_NAMES.has(name)) {
    checked = '2027-01-02 · Added';
  } else if (PRICE_REFRESHED_2027_01_02_NAMES.has(name)) {
    checked = '2027-01-02 · Price';
  } else if (PRICE_REFRESHED_2026_12_27_NAMES.has(name)) {
    checked = '2026-12-27 · Price';
  } else if (PRICE_REFRESHED_2026_12_26_NAMES.has(name) || PRICE_CHECKED_CHAIRS.has(name)) {
    checked = '2026-12-26 · Price';
  } else if (id !== undefined && id >= 460) {
    checked = '2026-12-26 · Added';
  } else if (meshCover !== '—') {
    checked = '2026-12-25 · Warranty';
  } else if (SPECS_CHECKED_CHAIRS.has(name)) {
    checked = '2026-12-25 · Specs';
  } else if (
    /^(Moustache |Home Quarters |Costway |AnthroDesk |TygerClaw Premium Full Mesh|Sealy Huxley)/.test(
      name
    )
  ) {
    checked = '2026-12-25 · Listing';
  }

  return {
    cost,
    upper,
    condition,
    out,
    mat,
    softMesh,
    softMeshNote,
    yes,
    adjustable,
    meshCover,
    uncertain,
    expired,
    coverage,
    checked,
  };
}

export function computeRatings(
  chair: RawChairTuple,
  meta: ChairMetadata,
  weights: readonly number[]
): (number | null)[] {
  const r: (number | null)[] = Array.from(chair[9], (ch) => Number(ch));
  if (isUnknownValue(chair[5]) && isUnknownValue(chair[7])) r[0] = null;
  if (isUnknownValue(chair[4])) r[1] = null;
  if (meta.uncertain) r[2] = null;
  if (isUnknownValue(chair[8])) {
    r[3] = null;
  } else if (r[3] !== null && r[3] >= 3 && !/^(Direct|Retail|Dealer|Service)/i.test(chair[12])) {
    // Penalize chairs lacking a confirmed replacement parts or manufacturer service channel
    r[3] = Math.max(1, r[3] - 1);
  }
  if (meta.mat === 'Unconfirmed') r[5] = null;
  if (meta.mat === 'Full mesh' || meta.mat === 'Suspension') r[5] = 5;
  if (meta.mat === 'Hybrid mesh' || meta.mat === 'Mesh option' || meta.mat === 'Mesh seat only') {
    r[5] = 4;
  }
  if (meta.mat === 'Padded / mesh' && r[5] !== null && r[5] > 3) {
    r[5] = 3;
  }
  if (isUnknownValue(chair[6])) r[6] = null;

  const qWeights = weights.map((v, i) => (i === 4 ? 0 : v));
  if (!qWeights.some(Boolean)) {
    qWeights.fill(1);
    qWeights[4] = 0;
  }
  const qWeightSum = qWeights.reduce((s, v) => s + v, 0);
  const quality = r.reduce<number>((t, v, i) => t + (v ?? 2) * qWeights[i], 0) / qWeightSum;

  r[4] = Number.isFinite(meta.cost)
    ? Math.max(1, Math.min(5, Math.round(quality + computePriceModifier(meta.cost))))
    : null;

  return r;
}

export function computeChairRow(
  chair: RawChairTuple,
  id: number,
  day: string,
  weights: readonly number[],
  personalEnabled: boolean,
  personalPoints: number
): ComputedChair {
  const meta = computeMetadata(chair, day, id);
  const ratings = computeRatings(chair, meta, weights);
  const sum = weights.reduce((a, b) => a + b, 0);
  const rawAuto = sum
    ? (ratings.reduce<number>((t, v, i) => t + weights[i] * (v === null ? 2 : v), 0) * 20) / sum
    : null;
  const autoScore = rawAuto !== null ? Math.round(rawAuto) : null;
  const delta = personalEnabled ? personalPoints : 0;
  const rawFit = rawAuto !== null ? Math.min(100, Math.max(0, rawAuto + delta)) : null;
  const fit = autoScore !== null ? Math.min(100, Math.max(0, autoScore + delta)) : null;

  const priceDisplay = meta.expired ? '—' : chair[1];
  const headrest = meta.adjustable ? `${chair[6]} · adjustable` : chair[6];
  const notes = `${meta.expired ? `Expired offer $${chair[1]}. ` : ''}${chair[10]}`;
  const availability = meta.out
    ? 'Listed sold out'
    : meta.expired
      ? 'Offer expired'
      : 'Check stock';

  const searchText = [
    chair[0],
    fit ?? '—',
    priceDisplay,
    chair[2],
    chair[3],
    chair[4],
    chair[5],
    headrest,
    chair[7],
    chair[8],
    ...ratings.map((v) => v ?? '—'),
    notes,
    chair[12],
    meta.coverage,
    meta.meshCover,
    meta.condition,
    availability,
    meta.checked,
    meta.mat,
    meta.softMesh,
    meta.softMeshNote,
  ]
    .join(' ')
    .toLowerCase();

  return {
    id,
    name: chair[0],
    fit,
    rawFit,
    autoScore,
    delta,
    priceDisplay,
    seatBack: chair[2],
    recline: chair[3],
    lumbar: chair[4],
    arms: chair[5],
    headrest,
    seatDepth: chair[7],
    warranty: chair[8],
    ratings,
    notes,
    parts: chair[12],
    modelUrl: chair[11],
    warrantyUrl: chair[13],
    partsUrl: chair[14],
    coverage: meta.coverage,
    meshCover: meta.meshCover,
    condition: meta.condition,
    availability,
    lastCheck: meta.checked,
    meta,
    searchText,
  };
}

export function getVisibleColumns(mode: ColumnMode, personalEnabled: boolean): ColumnId[] {
  const base: ColumnId[] = [
    0, 1, 2, 24, 9, 25, 26, 27, 3, 4, 5, 6, 7, 8, 18, 10, 11, 12, 13, 14, 15, 16, 28, 17,
  ];
  const filtered = base.filter(
    (i) =>
      i >= 24 ||
      i < 3 ||
      i === 9 ||
      i === 18 ||
      i === 17 ||
      !mode ||
      (mode === 'features' ? i < 10 : i >= 10)
  );
  if (personalEnabled) {
    filtered.splice(2, 0, PREFERENCE_COL);
  }
  return filtered;
}

export function getCellRawValue(chair: ComputedChair, col: ColumnId): string | number | null {
  switch (col) {
    case 0:
      return chair.name;
    case 1:
      return chair.fit;
    case 2:
      return chair.priceDisplay;
    case 3:
      return chair.seatBack;
    case 4:
      return chair.recline;
    case 5:
      return chair.lumbar;
    case 6:
      return chair.arms;
    case 7:
      return chair.headrest;
    case 8:
      return chair.seatDepth;
    case 9:
      return chair.warranty;
    case 10:
    case 11:
    case 12:
    case 13:
    case 14:
    case 15:
    case 16:
      return chair.ratings[col - 10];
    case 17:
      return chair.notes;
    case 18:
      return chair.parts;
    case 22:
      return chair.delta;
    case 24:
      return chair.coverage;
    case 25:
      return chair.meshCover;
    case 26:
      return chair.condition;
    case 27:
      return chair.availability;
    case 28:
      return chair.lastCheck;
  }
}

export interface ActiveRangeInfo {
  ranges: { col: RatingColumnId; min: number | null; max: number | null }[];
  invalidMessage: string;
  hiddenCount: number;
}

export function parseRatingRanges(
  rangeValues: RatingRangeMap,
  visibleCols: readonly ColumnId[]
): ActiveRangeInfo {
  const ranges: { col: RatingColumnId; min: number | null; max: number | null }[] = [];
  let invalidMessage = '';

  for (const col of RATING_COLUMNS) {
    const state = rangeValues[col];
    const minStr = state.min.trim();
    const maxStr = state.max.trim();
    const min = minStr === '' ? null : Number(minStr);
    const max = maxStr === '' ? null : Number(maxStr);
    const maxAllowed = col === 1 ? 100 : 5;
    const minAllowed = col === 1 ? 0 : 1;

    const minInvalid =
      min !== null && (!Number.isFinite(min) || min < minAllowed || min > maxAllowed);
    const maxInvalid =
      max !== null && (!Number.isFinite(max) || max < minAllowed || max > maxAllowed);

    if (minInvalid || maxInvalid || (min !== null && max !== null && min > max)) {
      invalidMessage = `${FIELD_LABELS[col]}: enter a valid range with min ≤ max.`;
    }
    if (min !== null || max !== null) {
      ranges.push({ col, min, max });
    }
  }

  const hiddenCount = ranges.filter((r) => !visibleCols.includes(r.col)).length;
  return { ranges, invalidMessage, hiddenCount };
}

export function createEmptyRatingRanges(): RatingRangeMap {
  return {
    1: { min: '', max: '' },
    10: { min: '', max: '' },
    11: { min: '', max: '' },
    12: { min: '', max: '' },
    13: { min: '', max: '' },
    14: { min: '', max: '' },
    15: { min: '', max: '' },
    16: { min: '', max: '' },
  };
}

export function createDefaultFilters(): FilterState {
  return {
    query: '',
    mode: '',
    lock: '',
    lowCad: '',
    highCad: '',
    meshSeatOnly: false,
    softMeshOnly: false,
    headrestIncluded: false,
    listedParts: false,
    material: '',
    condition: '',
    listMode: '',
    minCoverage: '',
    adjustableHeadrest: false,
    excludeSoldOut: false,
    pricedOnly: false,
    knownMeshWarranty: false,
  };
}

function compareTieBreaker(a: ComputedChair, b: ComputedChair): number {
  const fitDiff = (b.rawFit ?? -1) - (a.rawFit ?? -1);
  if (Math.abs(fitDiff) > 1e-6) return fitDiff;
  if (b.coverage !== a.coverage) return b.coverage - a.coverage;
  const aCost = Number.isFinite(a.meta.cost) ? a.meta.cost : Infinity;
  const bCost = Number.isFinite(b.meta.cost) ? b.meta.cost : Infinity;
  if (aCost !== bCost) return aCost - bCost;
  return a.name.localeCompare(b.name, 'en', { numeric: true });
}

export function filterAndSortChairs(
  allRows: readonly ComputedChair[],
  filters: FilterState,
  rangeInfo: ActiveRangeInfo,
  favs: ReadonlySet<string>,
  hidden: ReadonlySet<string>,
  picked: ReadonlySet<string>,
  sortCol: ColumnId,
  sortDir: 1 | -1
): { rows: ComputedChair[]; invalidPrice: boolean } {
  const lowNum = filters.lowCad === '' ? null : Number(filters.lowCad);
  const highNum = filters.highCad === '' ? null : Number(filters.highCad);
  const invalidPrice =
    (lowNum !== null && (!Number.isFinite(lowNum) || lowNum < 0)) ||
    (highNum !== null && (!Number.isFinite(highNum) || highNum < 0)) ||
    (lowNum !== null && highNum !== null && lowNum > highNum);

  if (invalidPrice || rangeInfo.invalidMessage) {
    return { rows: [], invalidPrice };
  }

  const q = filters.query.trim().toLowerCase();
  const minCov = filters.minCoverage === '' ? 0 : Number(filters.minCoverage) || 0;

  const filtered = allRows.filter((row) => {
    const m = row.meta;
    const name = row.name;

    if (filters.listMode === 'Selected' && !picked.has(name)) return false;
    if (filters.listMode === 'Hidden') {
      if (!hidden.has(name)) return false;
    } else if (filters.listMode !== 'Selected' && hidden.has(name)) {
      return false;
    }
    if (filters.listMode === 'Favourites' && !favs.has(name)) return false;

    if (q && !row.searchText.includes(q)) return false;
    if (filters.listedParts && !/^(Direct|Retail|Dealer)/.test(row.parts)) return false;
    if (filters.lock) {
      if (filters.lock === 'uncertain') {
        if (!m.uncertain) return false;
      } else if (row.recline.replace('*', '') !== filters.lock) {
        return false;
      }
    }
    if (
      filters.meshSeatOnly &&
      m.mat !== 'Full mesh' &&
      m.mat !== 'Hybrid mesh' &&
      m.mat !== 'Mesh seat only'
    ) {
      return false;
    }
    if (filters.softMeshOnly && m.softMesh === '') return false;
    if (filters.headrestIncluded && !m.yes) return false;
    if (filters.adjustableHeadrest && !m.adjustable) return false;
    if (filters.material && filters.material !== m.mat) return false;
    if (filters.condition && filters.condition !== m.condition) return false;
    if (filters.excludeSoldOut && m.out) return false;
    if (filters.knownMeshWarranty && m.meshCover === '—') return false;
    if (m.coverage < minCov) return false;

    if (filters.pricedOnly || lowNum !== null || highNum !== null) {
      if (!Number.isFinite(m.cost)) return false;
      if (lowNum !== null && m.upper < lowNum) return false;
      if (highNum !== null && m.cost > highNum) return false;
    }

    if (rangeInfo.ranges.length > 0) {
      const ok = rangeInfo.ranges.every(({ col, min, max }) => {
        const val = getCellRawValue(row, col);
        return (
          typeof val === 'number' &&
          Number.isFinite(val) &&
          (min === null || val >= min) &&
          (max === null || val <= max)
        );
      });
      if (!ok) return false;
    }

    return true;
  });

  filtered.sort((a, b) => {
    const x = getCellRawValue(a, sortCol);
    const y = getCellRawValue(b, sortCol);

    if (sortCol === PREFERENCE_COL) {
      const diff = sortDir * (Number(x) - Number(y));
      return diff !== 0 ? diff : compareTieBreaker(a, b);
    }

    const xMissing = x === null || x === '—';
    const yMissing = y === null || y === '—';
    if (xMissing || yMissing) {
      return Number(xMissing) - Number(yMissing);
    }

    let primary = 0;
    if (sortCol === 1) {
      primary = sortDir * ((a.rawFit ?? 0) - (b.rawFit ?? 0));
      if (Math.abs(primary) < 1e-6) primary = 0;
    } else if (sortCol === 2) {
      primary = sortDir * (parseFloat(String(x)) - parseFloat(String(y)));
    } else if (sortCol === 25) {
      primary =
        sortDir *
        (parseFloat(String(x).replace('Up to ', '')) - parseFloat(String(y).replace('Up to ', '')));
    } else if (typeof x === 'number' && typeof y === 'number') {
      primary = sortDir * (x - y);
    } else {
      primary = sortDir * String(x).localeCompare(String(y), 'en', { numeric: true });
    }

    return primary !== 0 ? primary : compareTieBreaker(a, b);
  });

  return { rows: filtered, invalidPrice };
}
