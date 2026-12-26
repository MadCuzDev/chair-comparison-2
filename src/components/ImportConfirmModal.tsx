import { useEffect } from 'react';
import type { PreferencesBackupV1 } from '../types';

interface ImportConfirmModalProps {
  pending: PreferencesBackupV1 | null;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ImportConfirmModal({ pending, onConfirm, onCancel }: ImportConfirmModalProps) {
  useEffect(() => {
    if (!pending) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pending, onCancel]);

  if (!pending) return null;

  const pointCount = Object.keys(pending.points).length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="import-confirm-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div
        className="w-full max-w-md rounded-xl border p-6 shadow-2xl space-y-4"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="space-y-1.5">
          <h2
            id="import-confirm-title"
            className="font-display text-lg font-bold"
            style={{ color: 'var(--text)' }}
          >
            Replace saved preferences?
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
            This backup will replace your current favourites, hidden chairs, custom scoring weights, and personal point adjustments.
          </p>
        </div>

        <div
          className="rounded-lg border px-4 py-3 text-xs font-mono tabular-nums space-y-1"
          style={{
            backgroundColor: 'var(--page)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text)',
          }}
        >
          <div>Favourites: {pending.fav.length}</div>
          <div>Hidden chairs: {pending.hide.length}</div>
          <div>Personal point overrides: {pointCount}</div>
          <div>Personal mode: {pending.enabled ? 'Enabled' : 'Disabled'}</div>
        </div>

        <div className="flex items-center justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border px-4 py-2 text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: 'var(--control)',
              borderColor: 'var(--control-border)',
              color: 'var(--text)',
            }}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg px-4 py-2 text-xs font-semibold cursor-pointer"
            style={{
              backgroundColor: 'var(--button)',
              color: 'var(--button-text)',
            }}
          >
            Restore backup
          </button>
        </div>
      </div>
    </div>
  );
}
