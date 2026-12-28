import { useRef } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Download,
  Palette,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Upload,
  X,
} from 'lucide-react';
import type {
  ColumnMode,
  ConditionCategory,
  FilterState,
  ListMode,
  MaterialCategory,
  ReclineLockFilter,
  ThemeId,
} from '../types';
import { THEME_OPTIONS } from '../types';
import type { ActiveRangeInfo } from '../utils/scoring';

interface ToolbarProps {
  filters: FilterState;
  onUpdateFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  personalEnabled: boolean;
  onTogglePersonal: (enabled: boolean) => void;
  theme: ThemeId;
  onChangeTheme: (theme: ThemeId) => void;
  scoringOpen: boolean;
  onToggleScoring: () => void;
  moreFiltersOpen: boolean;
  onToggleMoreFilters: () => void;
  filteredCount: number;
  totalCount: number;
  favCount: number;
  hiddenCount: number;
  pickedCount: number;
  rangeInfo: ActiveRangeInfo;
  invalidPrice: boolean;
  statusMessage: string;
  saveWarning: string;
  onClearRatingRanges: () => void;
  onClearPicked: () => void;
  onResetAll: () => void;
  onExport: () => void;
  onImportFile: (file: File) => void;
}

const COLUMN_MODES: { value: ColumnMode; label: string }[] = [
  { value: '', label: 'All columns' },
  { value: 'features', label: 'Specifications' },
  { value: 'scores', label: 'Seven ratings' },
];

export function Toolbar({
  filters,
  onUpdateFilter,
  personalEnabled,
  onTogglePersonal,
  theme,
  onChangeTheme,
  scoringOpen,
  onToggleScoring,
  moreFiltersOpen,
  onToggleMoreFilters,
  filteredCount,
  totalCount,
  favCount,
  hiddenCount,
  pickedCount,
  rangeInfo,
  invalidPrice,
  statusMessage,
  saveWarning,
  onClearRatingRanges,
  onClearPicked,
  onResetAll,
  onExport,
  onImportFile,
}: ToolbarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeAdvancedCount = [
    filters.material !== '',
    filters.condition !== '',
    filters.listMode !== '',
    filters.minCoverage !== '',
    filters.softMeshOnly,
    filters.adjustableHeadrest,
    filters.excludeSoldOut,
    filters.pricedOnly,
    filters.knownMeshWarranty,
  ].filter(Boolean).length;

  const alertMessage =
    rangeInfo.invalidMessage || (invalidPrice ? 'Check the CAD range (min must be ≤ max).' : '');

  return (
    <div className="space-y-3">
      {/* Row 1: Page intro + Theme + Scoring Weights trigger */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1
            className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: 'var(--text)' }}
          >
            {totalCount} office chairs and configurations
          </h1>
          <p className="text-sm" style={{ color: 'var(--muted)' }}>
            Canadian CAD pricing, warranty terms, replacement part availability, and weighted ergonomic fit ratings.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleScoring}
            aria-expanded={scoringOpen}
            className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            style={{
              backgroundColor: scoringOpen ? 'var(--heading)' : 'var(--control)',
              color: scoringOpen ? 'var(--heading-text)' : 'var(--text)',
              borderColor: scoringOpen ? 'var(--heading)' : 'var(--control-border)',
            }}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Scoring & weights
          </button>

          <label
            htmlFor="theme-select"
            className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0"
            style={{
              backgroundColor: 'var(--control)',
              borderColor: 'var(--control-border)',
              color: 'var(--muted)',
            }}
          >
            <Palette className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            <span>Theme</span>
            <select
              id="theme-select"
              aria-label="Color theme"
              value={theme}
              onChange={(e) => onChangeTheme(e.target.value as ThemeId)}
              className="bg-transparent font-semibold focus:outline-none cursor-pointer"
              style={{ color: 'var(--text)' }}
            >
              {THEME_OPTIONS.map((t) => (
                <option
                  key={t.id}
                  value={t.id}
                  style={{ backgroundColor: 'var(--surface)', color: 'var(--text)' }}
                >
                  {t.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* Row 2: Main filter controls bar */}
      <div
        className="rounded-xl border p-3.5 sm:p-4 space-y-3"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search input */}
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
              style={{ color: 'var(--muted)' }}
            />
            <input
              type="text"
              value={filters.query}
              onChange={(e) => onUpdateFilter('query', e.target.value)}
              placeholder="Search chairs, specs, notes, parts..."
              aria-label="Search chairs or features"
              className="h-9 w-full rounded-lg border pl-9 pr-8 text-sm transition-colors"
              style={{
                backgroundColor: 'var(--control)',
                borderColor: 'var(--control-border)',
                color: 'var(--text)',
              }}
            />
            {filters.query && (
              <button
                type="button"
                onClick={() => onUpdateFilter('query', '')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 cursor-pointer"
                style={{ color: 'var(--muted)' }}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Segmented Column View control */}
          <div
            role="group"
            aria-label="Column view"
            className="inline-flex items-center rounded-lg p-0.5 border"
            style={{
              backgroundColor: 'var(--surface-subtle)',
              borderColor: 'var(--border)',
            }}
          >
            {COLUMN_MODES.map((m) => {
              const active = filters.mode === m.value;
              return (
                <button
                  key={m.label}
                  type="button"
                  onClick={() => onUpdateFilter('mode', m.value)}
                  className="rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--surface)' : 'transparent',
                    color: active ? 'var(--text)' : 'var(--muted)',
                    boxShadow: active ? '0 1px 2px var(--shadow)' : 'none',
                  }}
                >
                  {m.label}
                </button>
              );
            })}
          </div>

          {/* Recline lock selector */}
          <select
            aria-label="Recline lock"
            value={filters.lock}
            onChange={(e) => onUpdateFilter('lock', e.target.value as ReclineLockFilter)}
            className="h-9 rounded-lg border px-2.5 text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: 'var(--control)',
              borderColor: 'var(--control-border)',
              color: 'var(--text)',
            }}
          >
            <option value="">All reclines</option>
            <option value="Any">Any position</option>
            <option value="Steps">Steps</option>
            <option value="Ends">Ends</option>
            <option value="Limit">Limit</option>
            <option value="Upright">Upright</option>
            <option value="Auto">Auto</option>
            <option value="No lock">No lock</option>
            <option value="uncertain">Unconfirmed lock</option>
          </select>

          {/* Price CAD min / max */}
          <div className="flex items-center gap-1.5">
            <input
              type="number"
              min={0}
              step="any"
              value={filters.lowCad}
              onChange={(e) => onUpdateFilter('lowCad', e.target.value)}
              placeholder="Min CAD"
              aria-label="Minimum CAD"
              className="h-9 w-24 rounded-lg border px-2.5 font-mono text-xs tabular-nums"
              style={{
                backgroundColor: 'var(--control)',
                borderColor: invalidPrice ? 'var(--accent)' : 'var(--control-border)',
                color: 'var(--text)',
              }}
            />
            <span className="text-xs" style={{ color: 'var(--muted)' }}>
              –
            </span>
            <input
              type="number"
              min={0}
              step="any"
              value={filters.highCad}
              onChange={(e) => onUpdateFilter('highCad', e.target.value)}
              placeholder="Max CAD"
              aria-label="Maximum CAD"
              className="h-9 w-24 rounded-lg border px-2.5 font-mono text-xs tabular-nums"
              style={{
                backgroundColor: 'var(--control)',
                borderColor: invalidPrice ? 'var(--accent)' : 'var(--control-border)',
                color: 'var(--text)',
              }}
            />
          </div>

          {/* Expandable More Filters trigger */}
          <button
            type="button"
            onClick={onToggleMoreFilters}
            aria-expanded={moreFiltersOpen}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            style={{
              backgroundColor: moreFiltersOpen || activeAdvancedCount > 0 ? 'var(--surface-subtle)' : 'var(--control)',
              borderColor: activeAdvancedCount > 0 ? 'var(--accent)' : 'var(--control-border)',
              color: 'var(--text)',
            }}
          >
            <span>More filters{activeAdvancedCount > 0 ? ` (${activeAdvancedCount})` : ''}</span>
            {moreFiltersOpen ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>

          {/* Reset filters & weights */}
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--control)',
              borderColor: 'var(--control-border)',
              color: 'var(--muted)',
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        {/* Quick Checkboxes Row */}
        <div
          className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t pt-3 text-xs"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={filters.meshSeatOnly}
                onChange={(e) => onUpdateFilter('meshSeatOnly', e.target.checked)}
                className="h-4 w-4 rounded accent-[var(--accent)] cursor-pointer"
              />
              <span>Mesh seat</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={filters.headrestIncluded}
                onChange={(e) => onUpdateFilter('headrestIncluded', e.target.checked)}
                className="h-4 w-4 rounded accent-[var(--accent)] cursor-pointer"
              />
              <span>Separate headrest included or budgeted</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={filters.listedParts}
                onChange={(e) => onUpdateFilter('listedParts', e.target.checked)}
                className="h-4 w-4 rounded accent-[var(--accent)] cursor-pointer"
              />
              <span>Listed parts or dealer ordering</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer select-none font-medium">
              <input
                type="checkbox"
                checked={personalEnabled}
                onChange={(e) => onTogglePersonal(e.target.checked)}
                className="h-4 w-4 rounded accent-[var(--accent)] cursor-pointer"
              />
              <span style={{ color: personalEnabled ? 'var(--accent)' : 'var(--text)' }}>
                Personal preferences (±20 pts)
              </span>
            </label>
          </div>

          {/* Clean unboxed live summary metadata */}
          <div className="flex flex-wrap items-center gap-2 text-xs tabular-nums" style={{ color: 'var(--muted)' }}>
            <span className="font-mono font-semibold" style={{ color: 'var(--text)' }}>
              {filteredCount} / {totalCount}
            </span>
            <span aria-hidden="true">·</span>
            <span aria-live="polite">
              {rangeInfo.ranges.length > 0
                ? `Rating filters: ${rangeInfo.ranges.length} active${
                    rangeInfo.hiddenCount > 0 ? ` (${rangeInfo.hiddenCount} hidden by view)` : ''
                  }`
                : 'Rating filters: off'}
            </span>
            {rangeInfo.ranges.length > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={onClearRatingRanges}
                  className="font-medium underline underline-offset-2 cursor-pointer"
                  style={{ color: 'var(--accent)' }}
                >
                  Clear rating filters
                </button>
              </>
            )}
          </div>
        </div>

        {/* Personal preferences inline helper */}
        {personalEnabled && (
          <p
            className="border-t pt-2.5 text-xs"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--muted)' }}
          >
            Adjust Fit by up to ±20 points per chair using the <strong style={{ color: 'var(--text)' }}>My points</strong> column. Click a chair&apos;s point number to reset it to 0. Turning this off keeps your saved adjustments in this browser.
          </p>
        )}

        {/* Expanded More Filters & Saved Chairs drawer */}
        {moreFiltersOpen && (
          <div
            className="border-t pt-3.5 space-y-3"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <select
                aria-label="Material"
                value={filters.material}
                onChange={(e) => onUpdateFilter('material', e.target.value as MaterialCategory)}
                className="h-9 rounded-lg border px-2.5 text-xs font-medium cursor-pointer"
                style={{
                  backgroundColor: 'var(--control)',
                  borderColor: 'var(--control-border)',
                  color: 'var(--text)',
                }}
              >
                <option value="">All materials</option>
                <option value="Full mesh">Full mesh</option>
                <option value="Hybrid mesh">Hybrid mesh</option>
                <option value="Mesh seat only">Mesh seat only</option>
                <option value="Mesh option">Mesh option</option>
                <option value="Suspension">Suspension</option>
                <option value="Padded / mesh">Padded / mesh</option>
                <option value="Other">Other</option>
                <option value="Unconfirmed">Unconfirmed</option>
              </select>

              <select
                aria-label="Condition"
                value={filters.condition}
                onChange={(e) => onUpdateFilter('condition', e.target.value as ConditionCategory)}
                className="h-9 rounded-lg border px-2.5 text-xs font-medium cursor-pointer"
                style={{
                  backgroundColor: 'var(--control)',
                  borderColor: 'var(--control-border)',
                  color: 'var(--text)',
                }}
              >
                <option value="">All conditions</option>
                <option value="Standard">Standard</option>
                <option value="Floor model">Floor model</option>
                <option value="Open box">Open box</option>
                <option value="Used">Used</option>
                <option value="Refurbished">Refurbished</option>
                <option value="Clearance">Clearance</option>
              </select>

              <select
                aria-label="Saved chairs"
                value={filters.listMode}
                onChange={(e) => onUpdateFilter('listMode', e.target.value as ListMode)}
                className="h-9 rounded-lg border px-2.5 text-xs font-medium cursor-pointer"
                style={{
                  backgroundColor: 'var(--control)',
                  borderColor: 'var(--control-border)',
                  color: 'var(--text)',
                }}
              >
                <option value="">All visible chairs</option>
                <option value="Favourites">Favourites ({favCount})</option>
                <option value="Hidden">Hidden ({hiddenCount})</option>
                <option value="Selected">Selected ({pickedCount})</option>
              </select>

              <label
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs"
                style={{
                  backgroundColor: 'var(--control)',
                  borderColor: 'var(--control-border)',
                  color: 'var(--muted)',
                }}
              >
                <span>Data ≥</span>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={filters.minCoverage}
                  onChange={(e) => onUpdateFilter('minCoverage', e.target.value)}
                  placeholder="0"
                  aria-label="Minimum data coverage percentage"
                  className="w-11 bg-transparent text-right font-mono text-xs tabular-nums focus:outline-none"
                  style={{ color: 'var(--text)' }}
                />
                <span>%</span>
              </label>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs pl-1">
                <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={filters.softMeshOnly}
                    onChange={(e) => onUpdateFilter('softMeshOnly', e.target.checked)}
                    className="h-4 w-4 rounded accent-[var(--accent)] cursor-pointer"
                  />
                  <span>Soft / flocked mesh</span>
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={filters.adjustableHeadrest}
                    onChange={(e) => onUpdateFilter('adjustableHeadrest', e.target.checked)}
                    className="h-4 w-4 rounded accent-[var(--accent)] cursor-pointer"
                  />
                  <span>Adjustable headrest</span>
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={filters.excludeSoldOut}
                    onChange={(e) => onUpdateFilter('excludeSoldOut', e.target.checked)}
                    className="h-4 w-4 rounded accent-[var(--accent)] cursor-pointer"
                  />
                  <span>Exclude listed sold out</span>
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={filters.pricedOnly}
                    onChange={(e) => onUpdateFilter('pricedOnly', e.target.checked)}
                    className="h-4 w-4 rounded accent-[var(--accent)] cursor-pointer"
                  />
                  <span>Priced only</span>
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={filters.knownMeshWarranty}
                    onChange={(e) => onUpdateFilter('knownMeshWarranty', e.target.checked)}
                    className="h-4 w-4 rounded accent-[var(--accent)] cursor-pointer"
                  />
                  <span>Known mesh warranty</span>
                </label>
              </div>
            </div>

            <div
              className="flex flex-wrap items-center justify-between gap-2 border-t pt-3"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={pickedCount === 0}
                  onClick={onClearPicked}
                  className="rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                  style={{
                    backgroundColor: 'var(--control)',
                    borderColor: 'var(--control-border)',
                    color: 'var(--text)',
                  }}
                >
                  Clear selection ({pickedCount})
                </button>
                <button
                  type="button"
                  onClick={onExport}
                  className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  style={{
                    backgroundColor: 'var(--control)',
                    borderColor: 'var(--control-border)',
                    color: 'var(--text)',
                  }}
                >
                  <Download className="h-3.5 w-3.5" />
                  Export preferences
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  style={{
                    backgroundColor: 'var(--control)',
                    borderColor: 'var(--control-border)',
                    color: 'var(--text)',
                  }}
                >
                  <Upload className="h-3.5 w-3.5" />
                  Import preferences
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      onImportFile(file);
                    }
                    e.target.value = '';
                  }}
                />
              </div>

              <span className="text-xs" style={{ color: 'var(--muted)' }}>
                Stars, hidden chairs, weights, and personal points are stored locally in this browser.
              </span>
            </div>
          </div>
        )}

        {/* Validation / Status announcements */}
        {(alertMessage || statusMessage || saveWarning) && (
          <div
            role={alertMessage || saveWarning ? 'alert' : 'status'}
            aria-live="polite"
            className="border-t pt-2.5 text-xs font-medium"
            style={{
              borderColor: 'var(--border-subtle)',
              color: alertMessage || saveWarning ? 'var(--accent)' : 'var(--muted)',
            }}
          >
            {alertMessage || saveWarning || statusMessage}
          </div>
        )}
      </div>
    </div>
  );
}
