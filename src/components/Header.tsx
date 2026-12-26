import type { ListMode } from '../types';

interface HeaderProps {
  listMode: ListMode;
  onSelectListMode: (mode: ListMode) => void;
  scoringOpen: boolean;
  onToggleScoring: () => void;
  pickedCount: number;
  onOpenCompare: () => void;
}

export function Header({
  listMode,
  onSelectListMode,
  scoringOpen,
  onToggleScoring,
  pickedCount,
  onOpenCompare,
}: HeaderProps) {
  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--page) 92%, transparent)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectListMode('');
          }}
          className="font-display text-base font-bold tracking-tight whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 sm:text-lg"
          style={{ color: 'var(--text)' }}
        >
          Canadian Chair Index
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav aria-label="Primary views" className="hidden md:flex items-center gap-6 text-sm font-medium">
          <button
            type="button"
            onClick={() => onSelectListMode('')}
            className="whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors cursor-pointer"
            style={{
              color: listMode === '' && !scoringOpen ? 'var(--accent)' : 'var(--muted)',
              borderColor: listMode === '' && !scoringOpen ? 'var(--accent)' : 'transparent',
            }}
          >
            All Chairs
          </button>
          <button
            type="button"
            onClick={() => onSelectListMode('Favourites')}
            className="whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors cursor-pointer"
            style={{
              color: listMode === 'Favourites' ? 'var(--accent)' : 'var(--muted)',
              borderColor: listMode === 'Favourites' ? 'var(--accent)' : 'transparent',
            }}
          >
            Favourites
          </button>
          <button
            type="button"
            onClick={() => onSelectListMode('Selected')}
            className="whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors cursor-pointer"
            style={{
              color: listMode === 'Selected' ? 'var(--accent)' : 'var(--muted)',
              borderColor: listMode === 'Selected' ? 'var(--accent)' : 'transparent',
            }}
          >
            Shortlist
          </button>
          <button
            type="button"
            onClick={onToggleScoring}
            aria-expanded={scoringOpen}
            className="whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors cursor-pointer"
            style={{
              color: scoringOpen ? 'var(--accent)' : 'var(--muted)',
              borderColor: scoringOpen ? 'var(--accent)' : 'transparent',
            }}
          >
            Scoring Weights
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            disabled={pickedCount < 2}
            onClick={onOpenCompare}
            className="whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed tabular-nums sm:text-sm"
            style={{
              backgroundColor: pickedCount >= 2 ? 'var(--button)' : 'var(--control)',
              color: pickedCount >= 2 ? 'var(--button-text)' : 'var(--text)',
              border: pickedCount >= 2 ? '1px solid transparent' : '1px solid var(--control-border)',
            }}
            title={
              pickedCount < 2
                ? 'Select 2 to 5 chairs with + to compare side by side'
                : `Compare ${pickedCount} selected chairs side by side`
            }
          >
            Compare ({pickedCount})
          </button>
        </div>
      </div>
    </header>
  );
}
