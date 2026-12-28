import { useEffect } from 'react';
import { Check, ExternalLink, Eye, EyeOff, Plus, Star, X } from 'lucide-react';
import type { ComputedChair } from '../types';
import { RATING_FIELDS } from '../utils/scoring';

interface ChairDetailDrawerProps {
  chair: ComputedChair | null;
  onClose: () => void;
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
}

export function ChairDetailDrawer({
  chair,
  onClose,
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
}: ChairDetailDrawerProps) {
  useEffect(() => {
    if (!chair) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [chair, onClose]);

  if (!chair) return null;

  const specRows: { label: string; value: string; href?: string }[] = [
    { label: 'Seat / back', value: chair.seatBack },
    { label: 'Material class', value: chair.meta.mat },
    ...(chair.meta.softMeshNote
      ? [{ label: 'Mesh feel', value: `${chair.meta.softMesh} · ${chair.meta.softMeshNote}` }]
      : []),
    { label: 'Recline lock', value: chair.recline },
    { label: 'Lumbar', value: chair.lumbar },
    { label: 'Armrests', value: chair.arms },
    { label: 'Headrest', value: chair.headrest },
    { label: 'Seat depth', value: chair.seatDepth },
    { label: 'Warranty', value: chair.warranty, href: chair.warrantyUrl || undefined },
    { label: 'Mesh coverage', value: chair.meshCover, href: chair.meshCover !== '—' && chair.warrantyUrl ? chair.warrantyUrl : undefined },
    { label: 'Replacement parts', value: chair.parts, href: chair.partsUrl || undefined },
    { label: 'Condition', value: chair.condition },
    { label: 'Availability', value: chair.availability },
    { label: 'Data coverage', value: `${chair.coverage}%` },
    { label: 'Last check', value: chair.lastCheck },
  ];

  const signedDelta = chair.delta > 0 ? `+${chair.delta}` : String(chair.delta);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-chair-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside
        className="flex h-full w-full max-w-lg flex-col border-l shadow-2xl overflow-hidden"
        style={{
          backgroundColor: 'var(--page)',
          borderColor: 'var(--border)',
        }}
      >
        {/* Drawer Header */}
        <div
          className="flex items-start justify-between gap-4 border-b px-5 py-4"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="space-y-1 min-w-0">
            <h2
              id="drawer-chair-title"
              className="font-display text-lg font-bold leading-snug"
              style={{ color: 'var(--text)' }}
            >
              {chair.name}
            </h2>
            <div className="flex flex-wrap items-center gap-2 text-xs tabular-nums" style={{ color: 'var(--muted)' }}>
              <span className="font-mono font-semibold" style={{ color: 'var(--text)' }}>
                {chair.priceDisplay === '—' ? 'Price unconfirmed' : `$${chair.priceDisplay} CAD`}
              </span>
              <span aria-hidden="true">·</span>
              <span>{chair.condition}</span>
              <span aria-hidden="true">·</span>
              <span>{chair.availability}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chair details"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border cursor-pointer"
            style={{
              backgroundColor: 'var(--control)',
              borderColor: 'var(--control-border)',
              color: 'var(--text)',
            }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={chair.modelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--button)',
                color: 'var(--button-text)',
              }}
            >
              <span>Open reference</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => onToggleFav(chair.name)}
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                backgroundColor: isFav ? 'var(--heading)' : 'var(--control)',
                color: isFav ? 'var(--heading-text)' : 'var(--text)',
                borderColor: isFav ? 'var(--heading)' : 'var(--control-border)',
              }}
            >
              <Star className="h-3.5 w-3.5" fill={isFav ? 'currentColor' : 'none'} />
              <span>{isFav ? 'Starred' : 'Star'}</span>
            </button>
            <button
              type="button"
              onClick={() => onTogglePicked(chair.name)}
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                backgroundColor: isPicked ? 'var(--heading)' : 'var(--control)',
                color: isPicked ? 'var(--heading-text)' : 'var(--text)',
                borderColor: isPicked ? 'var(--heading)' : 'var(--control-border)',
              }}
            >
              {isPicked ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              <span>{isPicked ? 'In compare' : 'Compare'}</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleHidden(chair.name)}
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                backgroundColor: isHidden ? 'var(--heading)' : 'var(--control)',
                color: isHidden ? 'var(--heading-text)' : 'var(--text)',
                borderColor: isHidden ? 'var(--heading)' : 'var(--control-border)',
              }}
            >
              {isHidden ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              <span>{isHidden ? 'Unhide' : 'Hide'}</span>
            </button>
          </div>

          {/* Fit Score Summary & Breakdown */}
          <div
            className="rounded-xl border p-4 space-y-4"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <h3 className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>
                  Weighted Fit score
                </h3>
                <div className="mt-0.5 flex items-baseline gap-2">
                  <span
                    className="font-mono text-3xl font-bold tabular-nums"
                    style={{ color: 'var(--accent)' }}
                  >
                    {chair.fit ?? '—'}
                  </span>
                  <span className="font-mono text-xs tabular-nums" style={{ color: 'var(--muted)' }}>
                    / 100
                  </span>
                </div>
              </div>

              {personalEnabled && (
                <div className="text-right space-y-1">
                  <div className="font-mono text-xs tabular-nums" style={{ color: 'var(--muted)' }}>
                    Auto {chair.autoScore ?? '—'} · My points
                  </div>
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      disabled={chair.delta === -20}
                      onClick={() => onAdjustPoints(chair.name, -1)}
                      className="h-7 w-7 rounded border text-sm font-semibold cursor-pointer disabled:opacity-40"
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
                      onClick={() => onAdjustPoints(chair.name, 0)}
                      className="h-7 w-10 rounded border font-mono text-xs font-semibold tabular-nums cursor-pointer"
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
                      {signedDelta}
                    </button>
                    <button
                      type="button"
                      disabled={chair.delta === 20}
                      onClick={() => onAdjustPoints(chair.name, 1)}
                      className="h-7 w-7 rounded border text-sm font-semibold cursor-pointer disabled:opacity-40"
                      style={{
                        backgroundColor: 'var(--control)',
                        borderColor: 'var(--control-border)',
                        color: 'var(--text)',
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-2.5 pt-1">
              {RATING_FIELDS.map(({ label, weightIndex }) => {
                const rating = chair.ratings[weightIndex];
                const weight = weights[weightIndex];
                const effective = rating ?? 2;
                const pct = (effective / 5) * 100;
                const weightPct = weightSum > 0 ? Math.round((weight / weightSum) * 100) : 0;

                return (
                  <div key={label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium" style={{ color: 'var(--text)' }}>
                        {label}{' '}
                        <span className="font-mono text-[11px]" style={{ color: 'var(--muted)' }}>
                          ({weightPct}% weight)
                        </span>
                      </span>
                      <span
                        className="font-mono text-xs font-semibold tabular-nums"
                        style={{
                          color: rating !== null ? `var(--score${rating}-text)` : 'var(--muted)',
                        }}
                      >
                        {rating !== null ? `${rating} / 5` : '— (counts as 2)'}
                      </span>
                    </div>
                    <div
                      className="h-2 w-full overflow-hidden rounded-full"
                      style={{ backgroundColor: 'var(--surface-subtle)' }}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-150"
                        style={{
                          width: `${pct}%`,
                          backgroundColor:
                            rating !== null ? `var(--score${rating}-text)` : 'var(--muted)',
                          opacity: rating !== null ? 0.85 : 0.35,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Notes / What to check */}
          <div className="space-y-1.5">
            <h3 className="text-xs font-semibold" style={{ color: 'var(--text)' }}>
              What to check
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
              {chair.notes || 'No additional notes recorded.'}
            </p>
          </div>

          {/* Specifications Table */}
          <div className="space-y-2">
            <h3 className="text-xs font-semibold" style={{ color: 'var(--text)' }}>
              Specifications & terms
            </h3>
            <dl
              className="divide-y rounded-xl border"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
              }}
            >
              {specRows.map(({ label, value, href }) => (
                <div
                  key={label}
                  className="grid grid-cols-3 gap-3 px-4 py-2.5 text-xs"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <dt className="font-medium" style={{ color: 'var(--muted)' }}>
                    {label}
                  </dt>
                  <dd className="col-span-2 break-words" style={{ color: 'var(--text)' }}>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:underline underline-offset-2"
                        style={{ color: 'var(--accent)' }}
                      >
                        <span>{value}</span>
                        <ExternalLink className="h-3 w-3 shrink-0" />
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </aside>
    </div>
  );
}
