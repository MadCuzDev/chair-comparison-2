import { useMemo, useState } from 'react';
import { ChairDetailDrawer } from './components/ChairDetailDrawer';
import { ChairTable } from './components/ChairTable';
import { CompareModal } from './components/CompareModal';
import { Header } from './components/Header';
import { ImportConfirmModal } from './components/ImportConfirmModal';
import { ScoringPanel } from './components/ScoringPanel';
import { Toolbar } from './components/Toolbar';
import { useChairStore } from './hooks/useChairStore';
import type { ListMode } from './types';

export default function App() {
  const store = useChairStore();
  const [scoringOpen, setScoringOpen] = useState(false);
  const [moreFiltersOpen, setMoreFiltersOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [inspectedChairId, setInspectedChairId] = useState<number | null>(null);

  const inspectedChair = useMemo(
    () => (inspectedChairId !== null ? store.allRows[inspectedChairId] ?? null : null),
    [inspectedChairId, store.allRows]
  );

  const handleSelectListMode = (mode: ListMode) => {
    store.updateFilter('listMode', mode);
    if (mode !== '') {
      setScoringOpen(false);
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col">
      <Header
        listMode={store.filters.listMode}
        onSelectListMode={handleSelectListMode}
        scoringOpen={scoringOpen}
        onToggleScoring={() => setScoringOpen((prev) => !prev)}
        pickedCount={store.picked.size}
        onOpenCompare={() => setCompareOpen(true)}
      />

      <main className="mx-auto w-full max-w-[1600px] flex-1 px-4 py-5 sm:px-6 space-y-4">
        <Toolbar
          filters={store.filters}
          onUpdateFilter={store.updateFilter}
          personalEnabled={store.personalEnabled}
          onTogglePersonal={store.togglePersonalEnabled}
          theme={store.theme}
          onChangeTheme={store.setTheme}
          scoringOpen={scoringOpen}
          onToggleScoring={() => setScoringOpen((prev) => !prev)}
          moreFiltersOpen={moreFiltersOpen}
          onToggleMoreFilters={() => setMoreFiltersOpen((prev) => !prev)}
          filteredCount={store.filteredRows.length}
          totalCount={store.totalCount}
          favCount={store.favs.size}
          hiddenCount={store.hiddenNames.size}
          pickedCount={store.picked.size}
          rangeInfo={store.rangeInfo}
          invalidPrice={store.invalidPrice}
          statusMessage={store.statusMessage}
          saveWarning={store.saveWarning}
          onClearRatingRanges={store.clearRatingRanges}
          onClearPicked={store.clearPicked}
          onResetAll={store.resetAll}
          onExport={store.exportPreferences}
          onImportFile={store.parseImportFile}
        />

        <ScoringPanel
          open={scoringOpen}
          onClose={() => setScoringOpen(false)}
          weights={store.weights}
          weightSum={store.weightSum}
          onUpdateWeight={store.updateWeight}
          onApplyPreset={store.applyWeightPreset}
          onResetWeights={store.resetWeightsOnly}
        />

        <ChairTable
          rows={store.filteredRows}
          visibleCols={store.visibleCols}
          sortCol={store.sortCol}
          sortDir={store.sortDir}
          onSort={store.handleSort}
          ratingRanges={store.ratingRanges}
          onUpdateRatingRange={store.updateRatingRange}
          weights={store.weights}
          weightSum={store.weightSum}
          personalEnabled={store.personalEnabled}
          favs={store.favs}
          hiddenNames={store.hiddenNames}
          picked={store.picked}
          onToggleFav={store.toggleFav}
          onTogglePicked={store.togglePicked}
          onToggleHidden={store.toggleHidden}
          onAdjustPoints={store.adjustPoints}
          onInspectChair={(chair) => setInspectedChairId(chair.id)}
          onResetAll={store.resetAll}
        />
      </main>

      <footer
        className="mx-auto w-full max-w-[1600px] border-t px-4 py-5 text-xs leading-relaxed sm:px-6"
        style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>Click column headings to sort.</span>
            <span aria-hidden="true">·</span>
            <span>Scroll sideways for remaining columns.</span>
            <span aria-hidden="true">·</span>
            <span>Chair names open model references.</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <a
              href="https://ca.libernovo.com/en-ca/blogs/omni-product-introduction/whats-the-difference-between-the-libernovo-omni-omni-se-omni-gen-and-omni-pro"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline underline-offset-2"
              style={{ color: 'var(--accent)' }}
            >
              Omni model differences
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://www.ergocentric.com/wp-content/uploads/tCentric_Hybrid_Warranty-2.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline underline-offset-2"
              style={{ color: 'var(--accent)' }}
            >
              tCentric warranty
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://www.branchfurniture.ca/products/ergonomic-pro-headrest"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline underline-offset-2"
              style={{ color: 'var(--accent)' }}
            >
              Branch Pro headrest
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://www.ergocentric.com/resources/how-to-use-your-chair/synchro-glide/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline underline-offset-2"
              style={{ color: 'var(--accent)' }}
            >
              Synchro Glide
            </a>
          </div>
        </div>
      </footer>

      <CompareModal
        open={compareOpen}
        chairs={store.comparedChairs}
        onClose={() => setCompareOpen(false)}
        onRemoveChair={store.togglePicked}
        onClearAll={store.clearPicked}
      />

      <ChairDetailDrawer
        chair={inspectedChair}
        onClose={() => setInspectedChairId(null)}
        weights={store.weights}
        weightSum={store.weightSum}
        personalEnabled={store.personalEnabled}
        isFav={inspectedChair ? store.favs.has(inspectedChair.name) : false}
        isPicked={inspectedChair ? store.picked.has(inspectedChair.name) : false}
        isHidden={inspectedChair ? store.hiddenNames.has(inspectedChair.name) : false}
        onToggleFav={store.toggleFav}
        onTogglePicked={store.togglePicked}
        onToggleHidden={store.toggleHidden}
        onAdjustPoints={store.adjustPoints}
      />

      <ImportConfirmModal
        pending={store.pendingImport}
        onConfirm={store.confirmImport}
        onCancel={store.cancelImport}
      />
    </div>
  );
}
