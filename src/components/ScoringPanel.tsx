import { RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { DEFAULT_WEIGHTS, RATING_FIELDS, WEIGHT_PRESETS } from '../utils/scoring';

interface ScoringPanelProps {
  open: boolean;
  onClose: () => void;
  weights: readonly number[];
  weightSum: number;
  onUpdateWeight: (index: number, value: number) => void;
  onApplyPreset: (weights: readonly number[]) => void;
  onResetWeights: () => void;
}

export function ScoringPanel({
  open,
  onClose,
  weights,
  weightSum,
  onUpdateWeight,
  onApplyPreset,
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
            Pick a preset profile or tune how strongly each 1–5 rating contributes to the Fit /100 score. Changes save automatically in this browser.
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

      {/* Curated Weight Presets */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium mr-1" style={{ color: 'var(--muted)' }}>
          Presets:
        </span>
        {WEIGHT_PRESETS.map((preset) => {
          const active = preset.weights.every((v, i) => v === weights[i]);
          return (
            <button
              key={preset.id}
              type="button"
              title={preset.description}
              aria-pressed={active}
              onClick={() => onApplyPreset(preset.weights)}
              className="rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              style={{
                backgroundColor: active ? 'var(--heading)' : 'var(--control)',
                color: active ? 'var(--heading-text)' : 'var(--text)',
                borderColor: active ? 'var(--heading)' : 'var(--control-border)',
              }}
            >
              {preset.label}
            </button>
          );
        })}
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
          <strong style={{ color: 'var(--text)' }}>Fit calculation:</strong> Fit is a subjective estimate. Each weight applies to a 1–5 rating; missing ratings contribute a conservative 2/5 and fail active range filters. Warranty &amp; parts factors in both warranty coverage and confirmed replacement-part channels (Direct, Dealer, Retail, or Service). Ties break by exact unrounded Fit, higher data coverage, and lower CAD price. Personal points (±20) apply last.
        </p>
        <p>
          <strong style={{ color: 'var(--text)' }}>Coverage & Value:</strong> Data coverage counts how many of eight fields (price through warranty) have usable details. Value combines the other six weighted ratings with a smooth CAD price curve (+1 at $250 or less, neutral at $600, −1 at $1,200, and −2 at $2,200+, clamped 1–5).
        </p>
        <p>
          <strong style={{ color: 'var(--text)' }}>Canadian pricing & checks:</strong> All amounts are CAD before tax and delivery. Budget ranges match overlapping ranges including starting prices. Mesh seat includes full mesh, hybrid mesh, and mesh-seat models; use Soft / flocked mesh for chenille, velvet, flannel, and knitted textiles.
        </p>
      </div>
    </section>
  );
}
