export type ThemeId =
  | 'light'
  | 'dark'
  | 'sepia'
  | 'graphite'
  | 'forest'
  | 'lavender'
  | 'espresso'
  | 'rose';

export interface ThemeOption {
  id: ThemeId;
  label: string;
  swatch: string;
  accent: string;
  isDark: boolean;
}

export const THEME_OPTIONS: readonly ThemeOption[] = [
  { id: 'light', label: 'Warm Light', swatch: '#faf5ef', accent: '#a34817', isDark: false },
  { id: 'dark', label: 'Warm Dark', swatch: '#181512', accent: '#ffb276', isDark: true },
  { id: 'sepia', label: 'Sepia', swatch: '#ede1cf', accent: '#963b13', isDark: false },
  { id: 'graphite', label: 'Graphite', swatch: '#111111', accent: '#ffb86b', isDark: true },
  { id: 'forest', label: 'Forest', swatch: '#121a15', accent: '#a9d5a4', isDark: true },
  { id: 'lavender', label: 'Lavender', swatch: '#f5f0f8', accent: '#713c8e', isDark: false },
  { id: 'espresso', label: 'Espresso', swatch: '#211510', accent: '#ffb779', isDark: true },
  { id: 'rose', label: 'Rose', swatch: '#faf0f0', accent: '#9c3b52', isDark: false },
];

export type ColumnMode = '' | 'features' | 'scores';
export type ListMode = '' | 'Favourites' | 'Hidden' | 'Selected';
export type MaterialCategory =
  | ''
  | 'Full mesh'
  | 'Hybrid mesh'
  | 'Mesh seat only'
  | 'Mesh option'
  | 'Suspension'
  | 'Padded / mesh'
  | 'Other'
  | 'Unconfirmed';
export type SoftMeshCategory = '' | 'Flocked / velvet' | 'Soft knit / textile';
export type ConditionCategory =
  | ''
  | 'Standard'
  | 'Floor model'
  | 'Open box'
  | 'Used'
  | 'Refurbished'
  | 'Clearance';

export type ReclineLockFilter =
  | ''
  | 'Any'
  | 'Steps'
  | 'Ends'
  | 'Limit'
  | 'Upright'
  | 'Auto'
  | 'No lock'
  | 'uncertain';

export type ColumnId =
  | 0
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 13
  | 14
  | 15
  | 16
  | 17
  | 18
  | 22
  | 24
  | 25
  | 26
  | 27
  | 28;

export type RatingColumnId = 1 | 10 | 11 | 12 | 13 | 14 | 15 | 16;

export interface RangeBound {
  min: string;
  max: string;
}

export type RatingRangeMap = Record<RatingColumnId, RangeBound>;

export interface WeightPreset {
  id: string;
  label: string;
  description: string;
  weights: readonly number[];
}

export interface ChairMetadata {
  cost: number;
  upper: number;
  condition: Exclude<ConditionCategory, ''>;
  out: boolean;
  mat: Exclude<MaterialCategory, ''>;
  softMesh: SoftMeshCategory;
  softMeshNote: string;
  yes: boolean;
  adjustable: boolean;
  meshCover: string;
  uncertain: boolean;
  expired: boolean;
  coverage: number;
  checked: string;
}

export interface ComputedChair {
  id: number;
  name: string;
  fit: number | null;
  rawFit: number | null;
  autoScore: number | null;
  delta: number;
  priceDisplay: string;
  seatBack: string;
  recline: string;
  lumbar: string;
  arms: string;
  headrest: string;
  seatDepth: string;
  warranty: string;
  ratings: readonly (number | null)[];
  notes: string;
  parts: string;
  modelUrl: string;
  warrantyUrl: string;
  partsUrl: string;
  coverage: number;
  meshCover: string;
  condition: Exclude<ConditionCategory, ''>;
  availability: string;
  lastCheck: string;
  meta: ChairMetadata;
  searchText: string;
}

export interface FilterState {
  query: string;
  mode: ColumnMode;
  lock: ReclineLockFilter;
  lowCad: string;
  highCad: string;
  meshSeatOnly: boolean;
  softMeshOnly: boolean;
  headrestIncluded: boolean;
  listedParts: boolean;
  material: MaterialCategory;
  condition: ConditionCategory;
  listMode: ListMode;
  minCoverage: string;
  adjustableHeadrest: boolean;
  excludeSoldOut: boolean;
  pricedOnly: boolean;
  knownMeshWarranty: boolean;
}

export interface PreferencesBackupV1 {
  version: 1;
  points: Record<string, number>;
  enabled: boolean;
  fav: string[];
  hide: string[];
  weights: number[];
}
