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
  13: 'Durability & cover',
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
  { col: 13, label: 'Durability & cover', weightIndex: 3 },
  { col: 14, label: 'Value', weightIndex: 4 },
  { col: 15, label: 'Cooling / mesh', weightIndex: 5 },
  { col: 16, label: 'Head support', weightIndex: 6 },
];

export const RATING_COLUMNS: readonly RatingColumnId[] = [1, 10, 11, 12, 13, 14, 15, 16];

export const DEFAULT_WEIGHTS: readonly number[] = [11, 10, 14, 14, 9, 33, 9];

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

const PRICE_REFRESHED_2026_12_26_IDS = new Set([
  0, 1, 2, 3, 4, 7, 10, 12, 15, 19, 20, 21, 22, 23, 25, 28, 30, 31, 32, 33, 34, 35, 37, 39, 40, 43,
  45, 46, 47, 48, 49, 50, 51, 52, 53, 55, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 74, 76, 77, 78,
  79, 80, 81, 82, 83, 84, 85, 87, 88, 89, 90, 91, 93, 94, 95, 96, 98, 100, 104, 105, 106, 108, 109,
  110, 111, 114, 116, 118, 121, 141, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208,
  209, 210, 216, 221, 222, 223, 226, 227, 228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238,
  239, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255, 256, 257,
  258, 259, 260, 264, 265, 266, 267, 268, 269, 270, 271, 272, 273, 274, 275, 276, 277, 278, 279,
  280, 281, 282, 284, 285, 286, 287, 288, 289, 290, 291, 293, 294, 295, 296, 297, 298, 299, 300,
  301, 302, 303, 304, 306, 307, 323, 324, 328, 329, 330, 331, 333, 334, 335, 336, 337, 338, 340,
  341, 342, 343, 344, 345, 346, 347, 348, 349, 350, 351, 352, 353, 354, 355, 356, 357, 358, 359,
  360, 361, 366, 367, 372, 373, 403, 404, 405, 406, 407, 408, 415, 418, 437, 438, 439, 440, 441,
  442, 443, 444, 445, 446, 447, 448, 449, 450, 451, 452, 454, 455, 456, 457, 460, 461, 462, 465,
  466, 467, 469, 470, 485, 486, 487, 488, 489, 490, 491, 492, 493, 494, 499, 502, 503, 504, 508,
  509, 510, 517, 518, 519, 521, 522, 527, 532, 533, 547, 548, 562, 563, 564, 565, 566, 567, 568,
  569, 570, 571, 585, 599, 601, 606, 607, 608, 610, 611, 614, 615, 617, 618, 619, 621, 622, 623,
  624, 625, 626, 627, 628, 636,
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
  'Desky Vanguard Gaming Chair',
  'Razer Fujin Pro',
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
  } else if (seat.startsWith('Mesh seat')) {
    mat = 'Mesh seat only';
  } else if (seat === 'Mesh option') {
    mat = 'Mesh option';
  } else if (/^(Padded|Foam|Fabric|Leather|Leatherette)\/mesh/i.test(seat)) {
    mat = 'Padded / mesh';
  } else if (/^(Check|Varies)/.test(seat)) {
    mat = 'Unconfirmed';
  }

  const yes = head === 'Yes' || head === 'Atlas' || head === 'Added';
  const adjustable =
    yes &&
    (/(?:adjustable|[234]D|height.adjustable) headrest|headrest (?:adjusts|moves|provides \d)|height and (?:angle|tilt) headrest/i.test(
      note
    ) ||
      ADJUSTABLE_HEADREST_OVERRIDE.has(name));

  let meshCover = '—';
  if (/^ergoCentric tCentric/.test(name)) {
    meshCover = '12 yr';
  } else if (/^Allsteel (Acuity|Lyric|Relate)$/.test(name)) {
    meshCover = '12 yr';
  } else if (/^HON (Nucleus|Convergence)$/.test(name)) {
    meshCover = '12 yr';
  } else if (
    name === 'Via Seating Genie' ||
    name === 'Neutral Posture 8000 Series' ||
    /^SitOnIt (Focus 2\.0|Torsa|Amplify|Wit)$/.test(name) ||
    name === 'Global G1 Ergo Select' ||
    name === 'Steelcase Reply Air' ||
    /^9to5 Seating (Strata|Vault)$/.test(name) ||
    /^Nightingale (CXO|IC2)/.test(name)
  ) {
    meshCover = '5 yr';
  } else if (name === 'AIS Natick') {
    meshCover = '3–5 yr';
  } else if (name === 'AIS Devens') {
    meshCover = '3 yr';
  } else if (/^Autonomous ErgoChair (Pro|Ultra 2)/.test(name)) {
    meshCover = '2 yr';
  } else if (/^Razer Fujin/.test(name)) {
    meshCover = 'Up to 1 yr';
  } else if (name === 'ASUS ROG Destrier Core') {
    meshCover = '1 yr';
  }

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
  if ((id !== undefined && PRICE_REFRESHED_2026_12_26_IDS.has(id)) || PRICE_CHECKED_CHAIRS.has(name)) {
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
  if (isUnknownValue(chair[8])) r[3] = null;
  if (meta.mat === 'Unconfirmed') r[5] = null;
  if (meta.mat === 'Mesh option') r[5] = 4;
  if (meta.mat === 'Mesh seat only') r[5] = 4;
  if (isUnknownValue(chair[6])) r[6] = null;

  const qWeights = weights.map((v, i) => (i === 4 ? 0 : v));
  if (!qWeights.some(Boolean)) {
    qWeights.fill(1);
    qWeights[4] = 0;
  }
  const qWeightSum = qWeights.reduce((s, v) => s + v, 0);
  const quality = r.reduce<number>((t, v, i) => t + (v ?? 2) * qWeights[i], 0) / qWeightSum;

  const priceMod = meta.cost <= 300 ? 1 : meta.cost > 1500 ? -2 : meta.cost > 900 ? -1 : 0;
  r[4] = Number.isFinite(meta.cost)
    ? Math.max(1, Math.min(5, Math.round(quality + priceMod)))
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
  const autoScore = sum
    ? Math.round((ratings.reduce<number>((t, v, i) => t + weights[i] * (v === null ? 2 : v), 0) * 20) / sum)
    : null;
  const delta = personalEnabled ? personalPoints : 0;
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
  ]
    .join(' ')
    .toLowerCase();

  return {
    id,
    name: chair[0],
    fit,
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
    if (filters.meshSeatOnly && m.mat !== 'Full mesh' && m.mat !== 'Mesh seat only') return false;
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
      return sortDir * (Number(x) - Number(y));
    }

    const xMissing = x === null || x === '—';
    const yMissing = y === null || y === '—';
    if (xMissing || yMissing) {
      return Number(xMissing) - Number(yMissing);
    }

    if (sortCol === 2) {
      return sortDir * (parseFloat(String(x)) - parseFloat(String(y)));
    }
    if (sortCol === 25) {
      return (
        sortDir *
        (parseFloat(String(x).replace('Up to ', '')) - parseFloat(String(y).replace('Up to ', '')))
      );
    }
    if (typeof x === 'number' && typeof y === 'number') {
      return sortDir * (x - y);
    }
    return sortDir * String(x).localeCompare(String(y), 'en', { numeric: true });
  });

  return { rows: filtered, invalidPrice };
}
