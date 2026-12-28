import { useEffect } from 'react';
import { ExternalLink, Trash2, X } from 'lucide-react';
import type { ColumnId, ComputedChair } from '../types';
import { COMPARE_ROW_COLS, FIELD_LABELS, getCellRawValue } from '../utils/scoring';

interface CompareModalProps {
  open: boolean;
  chairs: readonly ComputedChair[];
  onClose: () => void;
  onRemoveChair: (name: string) => void;
  onClearAll: () => void;
}

function getRowWinners(chairs: readonly ComputedChair[], col: ColumnId): { winners: Set<number>; label: string } {
  const winners = new Set<number>();
  if (chairs.length < 2) return { winners, label: '' };

  if (col === 1) {
    const vals = chairs.map((c) => c.rawFit).filter((v): v is number => v !== null);
    if (vals.length < 2) return { winners, label: '' };
    const max = Math.max(...vals);
    const min = Math.min(...vals);
    if (max - min < 1e-6) return { winners, label: '' };
    chairs.forEach((c) => {
      if (c.rawFit !== null && Math.abs(c.rawFit - max) < 1e-6) winners.add(c.id);
    });
    return { winners, label: 'Highest' };
  }

  if (col === 2) {
    const vals = chairs.map((c) => c.meta.cost).filter((v) => Number.isFinite(v));
    if (vals.length < 2) return { winners, label: '' };
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    if (max === min) return { winners, label: '' };
    chairs.forEach((c) => {
      if (Number.isFinite(c.meta.cost) && c.meta.cost === min) winners.add(c.id);
    });
    return { winners, label: 'Lowest' };
  }

  if (col === 24 || (col >= 10 && col <= 16)) {
    const vals = chairs
      .map((c) => getCellRawValue(c, col))
      .filter((v): v is number => typeof v === 'number' && Number.isFinite(v));
    if (vals.length < 2) return { winners, label: '' };
    const max = Math.max(...vals);
    const min = Math.min(...vals);
    if (max === min) return { winners, label: '' };
    chairs.forEach((c) => {
      const val = getCellRawValue(c, col);
      if (val === max) winners.add(c.id);
    });
    return { winners, label: 'Best' };
  }

  return { winners, label: '' };
}

export function CompareModal({
  open,
  chairs,
  onClose,
  onRemoveChair,
  onClearAll,
}: CompareModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const hasAnySoftMesh = chairs.some((c) => c.meta.softMeshNote !== '');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-6 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-[1280px] flex-col overflow-hidden rounded-xl border shadow-2xl"
        style={{
          backgroundColor: 'var(--page)',
          borderColor: 'var(--border)',
        }}
      >
        <div
          className="flex flex-wrap items-center justify-between gap-4 border-b px-5 py-4"
          style={{ borderColor: 'var(--border)' }}
        >
          <div>
            <h2
              id="compare-modal-title"
              className="font-display text-lg font-bold tracking-tight"
              style={{ color: 'var(--text)' }}
            >
              Side-by-side comparison ({chairs.length})
            </h2>
            <p className="text-xs" style={{ color: 'var(--muted)' }}>
              Comparing specifications, Canadian pricing, warranties, and weighted ergonomic ratings. Row leaders are marked.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {chairs.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  onClearAll();
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                style={{
                  backgroundColor: 'var(--control)',
                  borderColor: 'var(--control-border)',
                  color: 'var(--muted)',
                }}
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear all
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close comparison dialog"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border cursor-pointer"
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

        <div className="overflow-auto flex-1">
          {chairs.length === 0 ? (
            <div className="p-12 text-center text-sm" style={{ color: 'var(--muted)' }}>
              No chairs selected. Use the + Compare button on two to five chairs to compare them here.
            </div>
          ) : (
            <table className="w-full border-separate border-spacing-0 text-left text-xs sm:text-sm">
              <tbody>
                {COMPARE_ROW_COLS.map((col) => {
                  const { winners, label: winLabel } = getRowWinners(chairs, col);
                  return (
                    <tr key={col}>
                      <th
                        scope="row"
                        className="sticky left-0 z-10 min-w-[140px] max-w-[170px] border-b border-r px-4 py-2.5 text-xs font-semibold"
                        style={{
                          backgroundColor: 'var(--heading)',
                          color: 'var(--heading-text)',
                          borderColor: 'var(--border)',
                        }}
                      >
                        {FIELD_LABELS[col]}
                      </th>
                      {chairs.map((chair) => {
                        const raw = getCellRawValue(chair, col);
                        const isScoreCol = col >= 10 && col <= 16;
                        const scoreVal = isScoreCol && typeof raw === 'number' ? raw : null;
                        const isWinner = winners.has(chair.id);

                        let cellStyle: React.CSSProperties = {
                          backgroundColor:
                            isWinner && !isScoreCol ? 'var(--surface-subtle)' : 'var(--surface)',
                          color: 'var(--text)',
                          borderColor: 'var(--border-subtle)',
                        };

                        if (scoreVal !== null) {
                          cellStyle = {
                            backgroundColor: `var(--score${scoreVal})`,
                            color: `var(--score${scoreVal}-text)`,
                            borderColor: 'var(--border-subtle)',
                          };
                        }

                        return (
                          <td
                            key={chair.id}
                            className={`min-w-[200px] max-w-[280px] border-b border-r px-4 py-2.5 align-top ${
                              isScoreCol || col === 1 || col === 2 || col === 24
                                ? 'font-mono tabular-nums'
                                : ''
                            } ${isScoreCol || isWinner ? 'font-semibold' : ''}`}
                            style={cellStyle}
                          >
                            {col === 0 ? (
                              <div className="flex items-start justify-between gap-2">
                                <a
                                  href={chair.modelUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-display text-sm font-bold leading-snug hover:underline underline-offset-2"
                                  style={{ color: 'var(--accent)' }}
                                >
                                  <span>{chair.name}</span>
                                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                                </a>
                                <button
                                  type="button"
                                  onClick={() => onRemoveChair(chair.name)}
                                  aria-label={`Remove ${chair.name} from comparison`}
                                  title="Remove from comparison"
                                  className="rounded p-1 opacity-70 hover:opacity-100 cursor-pointer"
                                  style={{ color: 'var(--muted)' }}
                                >
                                  <X className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            ) : col === 1 ? (
                              <div className="flex items-baseline justify-between gap-2">
                                <span className="text-base font-bold" style={{ color: 'var(--accent)' }}>
                                  {chair.fit ?? '—'}
                                </span>
                                {isWinner && (
                                  <span className="font-sans text-[11px] font-medium" style={{ color: 'var(--accent)' }}>
                                    {winLabel}
                                  </span>
                                )}
                              </div>
                            ) : col === 2 ? (
                              <div className="flex items-baseline justify-between gap-2">
                                <span>{chair.priceDisplay === '—' ? '—' : `$${chair.priceDisplay}`}</span>
                                {isWinner && (
                                  <span className="font-sans text-[11px] font-medium" style={{ color: 'var(--accent)' }}>
                                    {winLabel}
                                  </span>
                                )}
                              </div>
                            ) : col === 24 ? (
                              <div className="flex items-baseline justify-between gap-2">
                                <span>{chair.coverage}%</span>
                                {isWinner && (
                                  <span className="font-sans text-[11px] font-medium" style={{ color: 'var(--accent)' }}>
                                    {winLabel}
                                  </span>
                                )}
                              </div>
                            ) : isScoreCol ? (
                              <div className="flex items-baseline justify-between gap-2">
                                <span>{String(raw ?? '—')}</span>
                                {isWinner && (
                                  <span className="font-sans text-[11px] font-medium opacity-85">
                                    {winLabel}
                                  </span>
                                )}
                              </div>
                            ) : col === 9 && chair.warrantyUrl ? (
                              <a
                                href={chair.warrantyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:underline underline-offset-2"
                                style={{ color: 'var(--accent)' }}
                              >
                                {chair.warranty}
                              </a>
                            ) : col === 18 && chair.partsUrl ? (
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
                              String(raw ?? '—')
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
                {hasAnySoftMesh && (
                  <tr>
                    <th
                      scope="row"
                      className="sticky left-0 z-10 min-w-[140px] max-w-[170px] border-b border-r px-4 py-2.5 text-xs font-semibold"
                      style={{
                        backgroundColor: 'var(--heading)',
                        color: 'var(--heading-text)',
                        borderColor: 'var(--border)',
                      }}
                    >
                      Mesh feel
                    </th>
                    {chairs.map((chair) => (
                      <td
                        key={chair.id}
                        className="min-w-[200px] max-w-[280px] border-b border-r px-4 py-2.5 align-top"
                        style={{
                          backgroundColor: 'var(--surface)',
                          color: chair.meta.softMeshNote ? 'var(--text)' : 'var(--muted)',
                          borderColor: 'var(--border-subtle)',
                        }}
                      >
                        {chair.meta.softMeshNote || 'Standard mesh / upholstery'}
                      </td>
                    ))}
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
