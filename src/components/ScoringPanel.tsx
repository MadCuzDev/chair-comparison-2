import { RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { DEFAULT_WEIGHTS, RATING_FIELDS } from '../utils/scoring';

interface ScoringPanelProps {
  open: boolean;
  onClose: () => void;
  weights: readonly number[];
  weightSum: number;
  onUpdateWeight: (index: number, value: number) => void;
  onResetWeights: () => void;
}

export function ScoringPanel({
  open,
  onClose,
  weights,
  weightSum,
  onUpdateWeight,
  onResetWeights,
}: ScoringPanelProps) {
  if (!open) return null;

  const isDefault = weights.every((v, i) => v === DEFAULT_WEIGHTS[i]);

  return (
    <section
      aria-label="Scoring, prices and adjustable weights"
      className="rounded-xl border p-5 sm:p-6"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b pb-4" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            <h2 className="text-base font-semibold tracking-tight sm:text-lg" style={{ color: 'var(--text)' }}>
              Scoring, prices and adjustable weights
            </h2>
          </div>
          <p className="text-sm" style={{ color: 'var(--muted)' }}>
            Tune how strongly each of the seven 1–5 ratings contributes to the Fit /100 score. Changes save automatically in this browser.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="font-mono text-xs tabular-nums" style={{ color: 'var(--muted)' }}>
            Total weight: <strong style={{ color: 'var(--text)' }}>{weightSum}</strong>
          </span>
          <button
            type="button"
            disabled={isDefault}
            onClick={onResetWeights}
            className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
            style={{
              backgroundColor: 'var(--control)',
              borderColor: 'var(--control-border)',
              color: 'var(--text)',
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Default weights
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close scoring weights panel"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--control)',
              borderColor: 'var(--control-border)',
              color: 'var(--text)',
            }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Seven Weight Controls */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
        {RATING_FIELDS.map(({ label, weightIndex }) => {
          const val = weights[weightIndex];
          const share = weightSum > 0 ? Math.round((val / weightSum) * 100) : 0;
          return (
            <div key={label} className="space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor={`weight-${weightIndex}`}
                  className="text-xs font-semibold"
                  style={{ color: 'var(--text)' }}
                >
                  {label}
                </label>
                <span className="font-mono text-[11px] tabular-nums" style={{ color: 'var(--muted)' }}>
                  {share}%
                </span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={val}
                  aria-label={`${label} weight slider`}
                  onChange={(e) => onUpdateWeight(weightIndex, Number(e.target.value))}
                  className="h-1.5 w-full cursor-pointer accent-[var(--accent)]"
                />
                <input
                  id={`weight-${weightIndex}`}
                  type="number"
                  min={0}
                  max={100}
                  value={val}
                  onChange={(e) => onUpdateWeight(weightIndex, Number(e.target.value))}
                  className="w-14 shrink-0 rounded-md border px-2 py-1 text-right font-mono text-xs tabular-nums"
                  style={{
                    backgroundColor: 'var(--control)',
                    borderColor: 'var(--control-border)',
                    color: 'var(--text)',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Methodology Reference Prose */}
      <div
        className="mt-5 grid grid-cols-1 gap-4 border-t pt-4 text-xs leading-relaxed md:grid-cols-3"
        style={{ borderColor: 'var(--border-subtle)', color: 'var(--muted)' }}
      >
        <p>
          <strong style={{ color: 'var(--text)' }}>Fit calculation:</strong> Fit is a subjective estimate. Each weight applies to a 1–5 rating. A dash means too little information to rate that feature; missing ratings contribute a conservative 2/5 to Fit and fail any active range filter for that rating. Personal points (±20) apply last.
        </p>
        <p>
          <strong style={{ color: 'var(--text)' }}>Coverage & Value:</strong> Data coverage counts how many of eight fields (price through warranty) have usable details, measuring completeness rather than accuracy. Value uses the other six weighted ratings, adding 1 at $300 or less, subtracting 1 above $900, and subtracting 2 above $1,500 (clamped 1–5).
        </p>
        <p>
          <strong style={{ color: 'var(--text)' }}>Canadian pricing & checks:</strong> All amounts are CAD before tax and delivery. Budget ranges match overlapping ranges including starting prices; dated promotions drop out after expiry. Cooling gives full credit to confirmed mesh seats and backs. Dates refer to individual checks, not a full review of each listing.
        </p>
      </div>
    </section>
  );
}
