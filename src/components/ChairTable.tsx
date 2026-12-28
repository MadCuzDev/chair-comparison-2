import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Check, Eye, EyeOff, Info, Plus, Star } from 'lucide-react';
import type { ColumnId, ComputedChair, RatingColumnId, RatingRangeMap } from '../types';
import { FIELD_LABELS, PREFERENCE_COL, RATING_COLUMNS } from '../utils/scoring';

interface ChairTableProps {
  rows: readonly ComputedChair[];
  visibleCols: readonly ColumnId[];
  sortCol: ColumnId;
  sortDir: 1 | -1;
  onSort: (col: ColumnId) => void;
  ratingRanges: RatingRangeMap;
  onUpdateRatingRange: (col: RatingColumnId, bound: 'min' | 'max', value: string) => void;
  weights: readonly number[];
  weightSum: number;
  personalEnabled: boolean;
  favs: ReadonlySet<string>;
  hiddenNames: ReadonlySet<string>;
  picked: ReadonlySet<string>;
  onToggleFav: (name: string) => void;
  onTogglePicked: (name: string) => void;
  onToggleHidden: (name: string) => void;
  onAdjustPoints: (name: string, step: -1 | 0 | 1) => void;
  onInspectChair: (chair: ComputedChair) => void;
  onResetAll: () => void;
}

const RATING_COL_SET = new Set<ColumnId>(RATING_COLUMNS);

function isRatingCol(col: ColumnId): col is RatingColumnId {
  return RATING_COL_SET.has(col);
}

function getColumnWidthClass(col: ColumnId, personalEnabled: boolean): string {
  switch (col) {
    case 0:
      return personalEnabled
        ? 'min-w-[160px] max-w-[240px] sm:min-w-[248px] sm:max-w-[270px]'
        : 'min-w-[170px] max-w-[250px] sm:min-w-[248px] sm:max-w-[270px]';
    case 1:
      return 'min-w-[126px]';
    case 2:
      return 'min-w-[110px]';
    case 9:
      return 'min-w-[162px]';
    case 17:
      return 'min-w-[300px] max-w-[380px]';
    case 18:
      return 'min-w-[196px]';
    case 22:
      return 'min-w-[132px]';
    case 24:
      return 'min-w-[84px]';
    case 25:
    case 26:
    case 27:
    case 28:
      return 'min-w-[120px]';
    case 10:
    case 11:
    case 12:
    case 13:
    case 14:
    case 15:
    case 16:
      return 'min-w-[124px]';
    default:
      return 'min-w-[124px] max-w-[210px]';
  }
}

interface ChairRowProps {
  chair: ComputedChair;
  visibleCols: readonly ColumnId[];
  weights: readonly number[];
  weightSum: number;
  personalEnabled: boolean;
  isFav: boolean;
  isPicked: boolean;
  isHidden: boolean;
  onToggleFav: (name: string) => void;
  onTogglePicked: (name: string) => void;
  onToggleHidden: (name: string) => void;
  onAdjustPoints: (name: string, step: -1 | 0 | 1) => void;
  onInspectChair: (chair: ComputedChair) => void;
}

const ChairRow = React.memo(function ChairRow({
  chair,
  visibleCols,
  weights,
  weightSum,
  personalEnabled,
  isFav,
  isPicked,
  isHidden,
  onToggleFav,
  onTogglePicked,
  onToggleHidden,
  onAdjustPoints,
  onInspectChair,
}: ChairRowProps) {
  const fitTooltip = weights
    .map((w, idx) => `${FIELD_LABELS[(10 + idx) as ColumnId]} ${chair.ratings[idx] ?? '—'} × ${w}`)
    .join(' | ');

  return (
    <tr>
      {visibleCols.map((col) => {
        if (col === 0) {
          return (
            <td key={col} className={`px-3 py-2.5 text-sm ${getColumnWidthClass(col, personalEnabled)}`}>
              <div className="flex flex-col gap-1.5">
                <a
                  href={chair.modelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium leading-snug hover:underline underline-offset-2"
                  style={{ color: 'var(--accent)' }}
                >
                  {chair.name}
                </a>
                <div className="flex flex-wrap items-center gap-1">
                  <button
                    type="button"
                    aria-pressed={isFav}
                    aria-label={`${isFav ? 'Remove star from' : 'Star'} ${chair.name}`}
                    title={isFav ? 'Remove from favourites' : 'Add to favourites'}
                    onClick={() => onToggleFav(chair.name)}
                    className="inline-flex h-6 items-center gap-1 rounded border px-1.5 text-[11px] font-medium transition-colors cursor-pointer"
                    style={{
                      backgroundColor: isFav ? 'var(--heading)' : 'var(--control)',
                      color: isFav ? 'var(--heading-text)' : 'var(--muted)',
                      borderColor: isFav ? 'var(--heading)' : 'var(--control-border)',
                    }}
                  >
                    <Star className="h-3 w-3" fill={isFav ? 'currentColor' : 'none'} />
                  </button>
                  <button
                    type="button"
                    aria-pressed={isPicked}
                    aria-label={`${isPicked ? 'Remove from comparison' : 'Compare'} ${chair.name}`}
                    title={isPicked ? 'Selected for comparison' : 'Add to side-by-side comparison'}
                    onClick={() => onTogglePicked(chair.name)}
                    className="inline-flex h-6 items-center gap-1 rounded border px-1.5 text-[11px] font-medium transition-colors cursor-pointer"
                    style={{
                      backgroundColor: isPicked ? 'var(--heading)' : 'var(--control)',
                      color: isPicked ? 'var(--heading-text)' : 'var(--muted)',
                      borderColor: isPicked ? 'var(--heading)' : 'var(--control-border)',
                    }}
                  >
                    {isPicked ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                    <span>{isPicked ? 'Picked' : 'Compare'}</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={isHidden}
                    aria-label={`${isHidden ? 'Show' : 'Hide'} ${chair.name}`}
                    title={isHidden ? 'Restore hidden chair' : 'Hide chair from default list'}
                    onClick={() => onToggleHidden(chair.name)}
                    className="inline-flex h-6 items-center gap-1 rounded border px-1.5 text-[11px] font-medium transition-colors cursor-pointer"
                    style={{
                      backgroundColor: isHidden ? 'var(--heading)' : 'var(--control)',
                      color: isHidden ? 'var(--heading-text)' : 'var(--muted)',
                      borderColor: isHidden ? 'var(--heading)' : 'var(--control-border)',
                    }}
                  >
                    {isHidden ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                  </button>
                  <button
                    type="button"
                    aria-label={`Inspect details for ${chair.name}`}
                    title="View full specs and Fit breakdown"
                    onClick={() => onInspectChair(chair)}
                    className="inline-flex h-6 items-center gap-1 rounded border px-1.5 text-[11px] font-medium transition-colors cursor-pointer"
                    style={{
                      backgroundColor: 'var(--control)',
                      color: 'var(--muted)',
                      borderColor: 'var(--control-border)',
                    }}
                  >
                    <Info className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </td>
          );
        }

        if (col === 1) {
          return (
            <td key={col} className={`px-3 py-2.5 text-sm ${getColumnWidthClass(col, personalEnabled)}`}>
              <div className="font-mono text-base font-bold tabular-nums" title={fitTooltip} style={{ color: 'var(--accent)' }}>
                {chair.fit ?? '—'}
              </div>
              {personalEnabled && weightSum > 0 && chair.autoScore !== null && (
                <div className="font-mono text-[11px] tabular-nums" style={{ color: 'var(--muted)' }}>
                  Auto {chair.autoScore}
                </div>
              )}
              {chair.coverage < 75 && (
                <div className="text-[11px] leading-tight" style={{ color: 'var(--muted)' }}>
                  Limited data
                </div>
              )}
            </td>
          );
        }

        if (col === PREFERENCE_COL) {
          const signed = chair.delta > 0 ? `+${chair.delta}` : String(chair.delta);
          return (
            <td key={col} className={`px-3 py-2.5 ${getColumnWidthClass(col, personalEnabled)}`}>
              <div className="inline-flex items-center gap-1">
                <button
                  type="button"
                  disabled={chair.delta === -20}
                  aria-label={`Subtract a point from ${chair.name}`}
                  onClick={() => onAdjustPoints(chair.name, -1)}
                  className="flex h-7 w-7 items-center justify-center rounded border text-sm font-semibold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{
                    backgroundColor: 'var(--control)',
                    borderColor: 'var(--control-border)',
                    color: 'var(--text)',
                  }}
                >
                  −
                </button>
                <button
                  type="button"
                  disabled={chair.delta === 0}
                  title="Reset to zero"
                  aria-label={`${chair.name}, ${signed} points. Reset to zero`}
                  onClick={() => onAdjustPoints(chair.name, 0)}
                  className="flex h-7 w-10 items-center justify-center rounded border font-mono text-xs font-semibold tabular-nums transition-colors cursor-pointer disabled:cursor-default"
                  style={{
                    backgroundColor:
                      chair.delta > 0
                        ? 'var(--score5)'
                        : chair.delta < 0
                          ? 'var(--score1)'
                          : 'var(--control)',
                    color:
                      chair.delta > 0
                        ? 'var(--score5-text)'
                        : chair.delta < 0
                          ? 'var(--score1-text)'
                          : 'var(--muted)',
                    borderColor: 'var(--control-border)',
                  }}
                >
                  {signed}
                </button>
                <button
                  type="button"
                  disabled={chair.delta === 20}
                  aria-label={`Add a point to ${chair.name}`}
                  onClick={() => onAdjustPoints(chair.name, 1)}
                  className="flex h-7 w-7 items-center justify-center rounded border text-sm font-semibold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{
                    backgroundColor: 'var(--control)',
                    borderColor: 'var(--control-border)',
                    color: 'var(--text)',
                  }}
                >
                  +
                </button>
              </div>
            </td>
          );
        }

        if (col === 2) {
          return (
            <td
              key={col}
              className={`px-3 py-2.5 font-mono text-xs font-medium tabular-nums ${getColumnWidthClass(col, personalEnabled)}`}
            >
              {chair.priceDisplay === '—' ? '—' : `$${chair.priceDisplay}`}
            </td>
          );
        }

        if (col === 24) {
          return (
            <td
              key={col}
              className={`px-3 py-2.5 font-mono text-xs tabular-nums ${getColumnWidthClass(col, personalEnabled)}`}
              style={{ color: chair.coverage < 75 ? 'var(--accent)' : 'var(--text)' }}
            >
              {chair.coverage}%
            </td>
          );
        }

        if (col === 9) {
          return (
            <td key={col} className={`px-3 py-2.5 text-xs leading-snug ${getColumnWidthClass(col, personalEnabled)}`}>
              {chair.warrantyUrl ? (
                <a
                  href={chair.warrantyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline underline-offset-2"
                  style={{ color: 'var(--accent)' }}
                >
                  {chair.warranty}
                </a>
              ) : (
                chair.warranty
              )}
            </td>
          );
        }

        if (col === 25) {
          return (
            <td key={col} className={`px-3 py-2.5 text-xs ${getColumnWidthClass(col, personalEnabled)}`}>
              {chair.meshCover !== '—' && chair.warrantyUrl ? (
                <a
                  href={chair.warrantyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline underline-offset-2"
                  style={{ color: 'var(--accent)' }}
                >
                  {chair.meshCover}
                </a>
              ) : (
                chair.meshCover
              )}
            </td>
          );
        }

        if (col === 18) {
          return (
            <td key={col} className={`px-3 py-2.5 text-xs leading-snug ${getColumnWidthClass(col, personalEnabled)}`}>
              {chair.partsUrl ? (
                <a
                  href={chair.partsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline underline-offset-2"
                  style={{ color: 'var(--accent)' }}
                >
                  {chair.parts}
                </a>
              ) : (
                chair.parts
              )}
            </td>
          );
        }

        if (col >= 10 && col <= 16) {
          const score = chair.ratings[col - 10];
          const scoreClass = score !== null ? `score-${score}` : '';
          return (
            <td
              key={col}
              className={`px-3 py-2.5 text-center font-mono text-sm font-semibold tabular-nums ${scoreClass} ${getColumnWidthClass(col, personalEnabled)}`}
            >
              {score ?? '—'}
            </td>
          );
        }

        let text = '';
        switch (col) {
          case 3:
            text = chair.seatBack;
            break;
          case 4:
            text = chair.recline;
            break;
          case 5:
            text = chair.lumbar;
            break;
          case 6:
            text = chair.arms;
            break;
          case 7:
            text = chair.headrest;
            break;
          case 8:
            text = chair.seatDepth;
            break;
          case 17:
            text = chair.notes;
            break;
          case 26:
            text = chair.condition;
            break;
          case 27:
            text = chair.availability;
            break;
          case 28:
            text = chair.lastCheck;
            break;
        }

        return (
          <td
            key={col}
            className={`px-3 py-2.5 text-xs leading-relaxed ${
              col === 28 ? 'font-mono tabular-nums whitespace-nowrap' : ''
            } ${getColumnWidthClass(col, personalEnabled)}`}
            style={{
              color:
                col === 27 && chair.meta.out
                  ? 'var(--accent)'
                  : col === 17
                    ? 'var(--muted)'
                    : 'var(--text)',
            }}
          >
            {text}
            {col === 3 && chair.meta.softMesh && (
              <div className="text-[11px] leading-tight" style={{ color: 'var(--accent)' }}>
                {chair.meta.softMesh}
              </div>
            )}
          </td>
        );
      })}
    </tr>
  );
});

const PAGE_SIZE = 100;

export function ChairTable({
  rows,
  visibleCols,
  sortCol,
  sortDir,
  onSort,
  ratingRanges,
  onUpdateRatingRange,
  weights,
  weightSum,
  personalEnabled,
  favs,
  hiddenNames,
  picked,
  onToggleFav,
  onTogglePicked,
  onToggleHidden,
  onAdjustPoints,
  onInspectChair,
  onResetAll,
}: ChairTableProps) {
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);

  useEffect(() => {
    setVisibleLimit(PAGE_SIZE);
  }, [rows]);

  const renderedRows = rows.length > visibleLimit ? rows.slice(0, visibleLimit) : rows;
  const remaining = rows.length - renderedRows.length;

  return (
    <div
      className="overflow-hidden rounded-xl border"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="chair-table-scroll">
        <table className="chair-table">
          <thead>
            <tr>
              {visibleCols.map((col) => {
                const sorted = sortCol === col;
                const ratingCol = isRatingCol(col);
                const range = ratingCol ? ratingRanges[col] : null;

                return (
                  <th
                    key={col}
                    scope="col"
                    aria-sort={sorted ? (sortDir === 1 ? 'ascending' : 'descending') : 'none'}
                    className={`px-3 py-2.5 text-left ${getColumnWidthClass(col, personalEnabled)}`}
                  >
                    <button
                      type="button"
                      onClick={() => onSort(col)}
                      className="flex w-full items-start justify-between gap-1.5 text-left text-xs font-semibold leading-snug tracking-wide hover:underline underline-offset-2 cursor-pointer"
                      style={{ color: 'var(--heading-text)', minHeight: ratingCol ? '30px' : 'auto' }}
                    >
                      <span>{col === 0 ? 'Chair ↗' : FIELD_LABELS[col]}</span>
                      <span className="mt-0.5 shrink-0" aria-hidden="true">
                        {sorted ? (
                          sortDir === 1 ? (
                            <ArrowUp className="h-3.5 w-3.5" />
                          ) : (
                            <ArrowDown className="h-3.5 w-3.5" />
                          )
                        ) : (
                          <span className="inline-block w-3.5" />
                        )}
                      </span>
                    </button>

                    {ratingCol && range && (
                      <div className="mt-2 grid grid-cols-2 gap-1.5">
                        {(['min', 'max'] as const).map((bound) => {
                          const val = range[bound];
                          const isActive = val !== '';
                          const labelText = bound === 'min' ? 'Min' : 'Max';
                          const ariaLabel = `${FIELD_LABELS[col]} ${bound === 'min' ? 'Minimum' : 'Maximum'}`;

                          return (
                            <label key={bound} className="flex flex-col gap-0.5 text-[10px] font-medium opacity-95">
                              <span>{labelText}</span>
                              {col === 1 ? (
                                <input
                                  type="number"
                                  min={0}
                                  max={100}
                                  step={1}
                                  placeholder="Any"
                                  aria-label={ariaLabel}
                                  value={val}
                                  onChange={(e) => onUpdateRatingRange(col, bound, e.target.value)}
                                  className="h-7 w-full rounded px-1.5 font-mono text-[11px] tabular-nums"
                                  style={{
                                    backgroundColor: 'var(--control)',
                                    color: 'var(--text)',
                                    border: isActive
                                      ? '2px solid var(--accent)'
                                      : '1px solid var(--control-border)',
                                  }}
                                />
                              ) : (
                                <select
                                  aria-label={ariaLabel}
                                  value={val}
                                  onChange={(e) => onUpdateRatingRange(col, bound, e.target.value)}
                                  className="h-7 w-full rounded px-1 font-mono text-[11px] cursor-pointer"
                                  style={{
                                    backgroundColor: 'var(--control)',
                                    color: 'var(--text)',
                                    border: isActive
                                      ? '2px solid var(--accent)'
                                      : '1px solid var(--control-border)',
                                  }}
                                >
                                  <option value="">Any</option>
                                  <option value="1">1</option>
                                  <option value="2">2</option>
                                  <option value="3">3</option>
                                  <option value="4">4</option>
                                  <option value="5">5</option>
                                </select>
                              )}
                            </label>
                          );
                        })}
                      </div>
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={visibleCols.length} className="px-6 py-16 text-center">
                  <div className="mx-auto max-w-md space-y-3">
                    <p className="font-display text-base font-semibold" style={{ color: 'var(--text)' }}>
                      No chairs match the current filters
                    </p>
                    <p className="text-sm" style={{ color: 'var(--muted)' }}>
                      Try widening your CAD price range, relaxing an active rating range, or switching back to all visible chairs.
                    </p>
                    <button
                      type="button"
                      onClick={onResetAll}
                      className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
                      style={{
                        backgroundColor: 'var(--button)',
                        color: 'var(--button-text)',
                      }}
                    >
                      Reset filters & weights
                    </button>
                  </div>
                </td>
              </tr>
            ) : (
              renderedRows.map((chair) => (
                <ChairRow
                  key={chair.id}
                  chair={chair}
                  visibleCols={visibleCols}
                  weights={weights}
                  weightSum={weightSum}
                  personalEnabled={personalEnabled}
                  isFav={favs.has(chair.name)}
                  isPicked={picked.has(chair.name)}
                  isHidden={hiddenNames.has(chair.name)}
                  onToggleFav={onToggleFav}
                  onTogglePicked={onTogglePicked}
                  onToggleHidden={onToggleHidden}
                  onAdjustPoints={onAdjustPoints}
                  onInspectChair={onInspectChair}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
      {remaining > 0 && (
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3 text-xs"
          style={{
            backgroundColor: 'var(--surface-subtle)',
            borderColor: 'var(--border)',
            color: 'var(--muted)',
          }}
        >
          <span className="font-mono tabular-nums">
            Showing <strong style={{ color: 'var(--text)' }}>{renderedRows.length}</strong> of{' '}
            <strong style={{ color: 'var(--text)' }}>{rows.length}</strong> chairs
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setVisibleLimit((prev) => prev + PAGE_SIZE)}
              className="rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--control)',
                borderColor: 'var(--control-border)',
                color: 'var(--text)',
              }}
            >
              Show {Math.min(PAGE_SIZE, remaining)} more
            </button>
            <button
              type="button"
              onClick={() => setVisibleLimit(rows.length)}
              className="rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--control)',
                borderColor: 'var(--control-border)',
                color: 'var(--accent)',
              }}
            >
              Show all ({rows.length})
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
