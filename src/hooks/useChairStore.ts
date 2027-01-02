import { useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react';
import { RAW_CHAIRS } from '../data/chairs';
import type {
  ColumnId,
  FilterState,
  PreferencesBackupV1,
  RatingColumnId,
  RatingRangeMap,
  ThemeId,
} from '../types';
import { THEME_OPTIONS } from '../types';
import {
  DEFAULT_WEIGHTS,
  PREFERENCE_COL,
  RENAMED_CHAIRS,
  computeChairRow,
  createDefaultFilters,
  createEmptyRatingRanges,
  filterAndSortChairs,
  getTorontoToday,
  getVisibleColumns,
  parseRatingRanges,
} from '../utils/scoring';

const THEME_KEY = 'chair-comparison-theme';
const PREF_KEY = 'chair-comparison-preferences-v1';
const LISTS_KEY = 'chair-lists-v1';
const WEIGHTS_KEY = 'chair-weights-v1';

const VALID_THEME_IDS = new Set<string>(THEME_OPTIONS.map((t) => t.id));
const VALID_CHAIR_NAMES = new Set<string>(RAW_CHAIRS.map((c) => c[0]));

function loadInitialTheme(): { theme: ThemeId; isExplicit: boolean } {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved && VALID_THEME_IDS.has(saved)) {
      return { theme: saved as ThemeId, isExplicit: true };
    }
  } catch {
    // ignore storage read error
  }
  const prefersDark =
    typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches;
  return { theme: prefersDark ? 'dark' : 'light', isExplicit: false };
}

const LEGACY_DEFAULT_WEIGHT_SETS: readonly (readonly number[])[] = [
  [11, 10, 14, 14, 9, 33, 9],
  [10, 9, 12, 28, 8, 25, 8],
];

function loadInitialWeights(): number[] {
  try {
    const saved = JSON.parse(localStorage.getItem(WEIGHTS_KEY) || 'null');
    if (
      Array.isArray(saved) &&
      saved.length === 7 &&
      saved.every((v) => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 100)
    ) {
      if (LEGACY_DEFAULT_WEIGHT_SETS.some((preset) => saved.every((v, i) => v === preset[i]))) {
        return [...DEFAULT_WEIGHTS];
      }
      return saved;
    }
  } catch {
    // ignore
  }
  return [...DEFAULT_WEIGHTS];
}

function loadInitialPreferences(): { enabled: boolean; points: Record<string, number> } {
  try {
    const saved = JSON.parse(localStorage.getItem(PREF_KEY) || '{}');
    const points: Record<string, number> = {};
    if (saved && typeof saved.points === 'object' && saved.points !== null) {
      for (const [rawName, val] of Object.entries(saved.points)) {
        if (typeof val === 'number' && Number.isInteger(val) && Math.abs(val) <= 20 && val !== 0) {
          const mapped = RENAMED_CHAIRS.get(rawName) ?? rawName;
          if (VALID_CHAIR_NAMES.has(mapped)) {
            points[mapped] = val;
          }
        }
      }
    }
    return { enabled: saved?.enabled === true, points };
  } catch {
    return { enabled: false, points: {} };
  }
}

function loadInitialLists(): { fav: string[]; hide: string[] } {
  try {
    const saved = JSON.parse(localStorage.getItem(LISTS_KEY) || '{}');
    const fav = Array.isArray(saved?.fav)
      ? saved.fav.filter((n: unknown): n is string => typeof n === 'string' && VALID_CHAIR_NAMES.has(n))
      : [];
    const hide = Array.isArray(saved?.hide)
      ? saved.hide.filter((n: unknown): n is string => typeof n === 'string' && VALID_CHAIR_NAMES.has(n))
      : [];
    return { fav, hide };
  } catch {
    return { fav: [], hide: [] };
  }
}

export function useChairStore() {
  const initialTheme = useMemo(() => loadInitialTheme(), []);
  const initialPrefs = useMemo(() => loadInitialPreferences(), []);
  const initialLists = useMemo(() => loadInitialLists(), []);

  const [theme, setThemeState] = useState<ThemeId>(initialTheme.theme);
  const [themeExplicit, setThemeExplicit] = useState<boolean>(initialTheme.isExplicit);
  const [weights, setWeights] = useState<number[]>(() => loadInitialWeights());
  const [personalEnabled, setPersonalEnabled] = useState<boolean>(initialPrefs.enabled);
  const [points, setPoints] = useState<Record<string, number>>(initialPrefs.points);
  const [favs, setFavs] = useState<Set<string>>(() => new Set(initialLists.fav));
  const [hiddenNames, setHiddenNames] = useState<Set<string>>(() => new Set(initialLists.hide));
  const [picked, setPicked] = useState<Set<string>>(() => new Set());
  const [filters, setFilters] = useState<FilterState>(() => createDefaultFilters());
  const [ratingRanges, setRatingRanges] = useState<RatingRangeMap>(() => createEmptyRatingRanges());
  const [sortCol, setSortCol] = useState<ColumnId>(1);
  const [sortDir, setSortDir] = useState<1 | -1>(-1);
  const [todayStr, setTodayStr] = useState<string>(() => getTorontoToday());
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [saveWarning, setSaveWarning] = useState<string>('');
  const [pendingImport, setPendingImport] = useState<PreferencesBackupV1 | null>(null);

  // Sync theme to documentElement
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Listen to OS color scheme changes when theme isn't explicitly chosen
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => {
      if (!themeExplicit) {
        setThemeState(e.matches ? 'dark' : 'light');
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [themeExplicit]);

  // Refresh Toronto date every minute & on visibilitychange for expiry checks
  useEffect(() => {
    const checkDate = () => {
      const next = getTorontoToday();
      setTodayStr((prev) => (prev === next ? prev : next));
    };
    const interval = window.setInterval(checkDate, 60000);
    document.addEventListener('visibilitychange', checkDate);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', checkDate);
    };
  }, []);

  const setTheme = useCallback((next: ThemeId) => {
    setThemeState(next);
    setThemeExplicit(true);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  const persistWeights = useCallback((next: number[]) => {
    try {
      localStorage.setItem(WEIGHTS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }, []);

  const persistPreferences = useCallback((enabled: boolean, nextPoints: Record<string, number>) => {
    try {
      localStorage.setItem(PREF_KEY, JSON.stringify({ enabled, points: nextPoints }));
      setSaveWarning('');
    } catch {
      setSaveWarning('Preferences could not be saved in this browser.');
    }
  }, []);

  const persistLists = useCallback((nextFavs: Set<string>, nextHidden: Set<string>) => {
    try {
      localStorage.setItem(
        LISTS_KEY,
        JSON.stringify({ fav: [...nextFavs], hide: [...nextHidden] })
      );
      setSaveWarning('');
    } catch {
      setSaveWarning('Unable to save lists in this browser.');
    }
  }, []);

  const updateWeight = useCallback(
    (index: number, rawValue: number) => {
      const clamped = Number.isFinite(rawValue) ? Math.min(100, Math.max(0, Math.round(rawValue))) : 0;
      setWeights((prev) => {
        const next = [...prev];
        next[index] = clamped;
        persistWeights(next);
        return next;
      });
    },
    [persistWeights]
  );

  const applyWeightPreset = useCallback(
    (presetWeights: readonly number[]) => {
      const next = presetWeights.map((v) => Math.min(100, Math.max(0, Math.round(v))));
      setWeights(next);
      persistWeights(next);
    },
    [persistWeights]
  );

  const resetWeightsOnly = useCallback(() => {
    const next = [...DEFAULT_WEIGHTS];
    setWeights(next);
    persistWeights(next);
  }, [persistWeights]);

  const togglePersonalEnabled = useCallback(
    (enabled: boolean) => {
      setPersonalEnabled(enabled);
      if (!enabled && sortCol === PREFERENCE_COL) {
        setSortCol(1);
        setSortDir(-1);
      }
      persistPreferences(enabled, points);
    },
    [persistPreferences, points, sortCol]
  );

  const adjustPoints = useCallback(
    (chairName: string, step: -1 | 0 | 1) => {
      setPoints((prev) => {
        const current = prev[chairName] ?? 0;
        const nextVal = step === 0 ? 0 : Math.max(-20, Math.min(20, current + step));
        const next = { ...prev };
        if (nextVal === 0) {
          delete next[chairName];
        } else {
          next[chairName] = nextVal;
        }
        persistPreferences(personalEnabled, next);
        return next;
      });
    },
    [persistPreferences, personalEnabled]
  );

  const toggleFav = useCallback(
    (chairName: string) => {
      setFavs((prev) => {
        const next = new Set(prev);
        if (next.has(chairName)) next.delete(chairName);
        else next.add(chairName);
        persistLists(next, hiddenNames);
        return next;
      });
    },
    [hiddenNames, persistLists]
  );

  const toggleHidden = useCallback(
    (chairName: string) => {
      setHiddenNames((prev) => {
        const next = new Set(prev);
        if (next.has(chairName)) next.delete(chairName);
        else next.add(chairName);
        persistLists(favs, next);
        return next;
      });
    },
    [favs, persistLists]
  );

  const togglePicked = useCallback((chairName: string) => {
    setPicked((prev) => {
      const next = new Set(prev);
      if (next.has(chairName)) {
        next.delete(chairName);
        setStatusMessage('');
        return next;
      }
      if (next.size >= 5) {
        setStatusMessage('Select up to five chairs to compare.');
        return prev;
      }
      next.add(chairName);
      setStatusMessage('');
      return next;
    });
  }, []);

  const clearPicked = useCallback(() => {
    setPicked(new Set());
    setStatusMessage('');
  }, []);

  const updateFilter = useCallback(<K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setStatusMessage('');
  }, []);

  const updateRatingRange = useCallback(
    (col: RatingColumnId, bound: 'min' | 'max', value: string) => {
      setRatingRanges((prev) => ({
        ...prev,
        [col]: { ...prev[col], [bound]: value },
      }));
    },
    []
  );

  const clearRatingRanges = useCallback(() => {
    setRatingRanges(createEmptyRatingRanges());
  }, []);

  const handleSort = useCallback((col: ColumnId) => {
    setSortCol((prevCol) => {
      if (prevCol === col) {
        setSortDir((prevDir) => (prevDir === 1 ? -1 : 1));
        return prevCol;
      }
      setSortDir(col === 1 || col >= 10 ? -1 : 1);
      return col;
    });
  }, []);

  const resetAll = useCallback(() => {
    setFilters(createDefaultFilters());
    setRatingRanges(createEmptyRatingRanges());
    setSortCol(1);
    setSortDir(-1);
    const nextWeights = [...DEFAULT_WEIGHTS];
    setWeights(nextWeights);
    persistWeights(nextWeights);
    setStatusMessage('');
  }, [persistWeights]);

  const exportPreferences = useCallback(() => {
    const payload: PreferencesBackupV1 = {
      version: 1,
      points,
      enabled: personalEnabled,
      fav: [...favs],
      hide: [...hiddenNames],
      weights,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'chair-preferences.json';
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, [favs, hiddenNames, personalEnabled, points, weights]);

  const parseImportFile = useCallback(async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (
        !parsed ||
        parsed.version !== 1 ||
        !Array.isArray(parsed.fav) ||
        !Array.isArray(parsed.hide) ||
        !parsed.points ||
        typeof parsed.points !== 'object' ||
        !Array.isArray(parsed.weights) ||
        parsed.weights.length !== 7 ||
        !parsed.weights.every(
          (v: unknown) => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 100
        )
      ) {
        throw new Error('Invalid backup format');
      }
      setSaveWarning('');
      setPendingImport(parsed as PreferencesBackupV1);
    } catch {
      setSaveWarning('Unable to import this preferences file.');
    }
  }, []);

  const confirmImport = useCallback(() => {
    if (!pendingImport) return;
    const nextFavs = new Set(
      pendingImport.fav.filter((n) => typeof n === 'string' && VALID_CHAIR_NAMES.has(n))
    );
    const nextHidden = new Set(
      pendingImport.hide.filter((n) => typeof n === 'string' && VALID_CHAIR_NAMES.has(n))
    );
    const nextPoints: Record<string, number> = {};
    for (const [name, val] of Object.entries(pendingImport.points)) {
      if (typeof val === 'number' && Number.isInteger(val) && Math.abs(val) <= 20 && val !== 0) {
        const mapped = RENAMED_CHAIRS.get(name) ?? name;
        if (VALID_CHAIR_NAMES.has(mapped)) {
          nextPoints[mapped] = val;
        }
      }
    }
    const nextEnabled = pendingImport.enabled === true;
    const nextWeights = pendingImport.weights.map((v) => Math.min(100, Math.max(0, Math.round(v))));

    setFavs(nextFavs);
    setHiddenNames(nextHidden);
    setPoints(nextPoints);
    setPersonalEnabled(nextEnabled);
    setWeights(nextWeights);

    persistPreferences(nextEnabled, nextPoints);
    persistLists(nextFavs, nextHidden);
    persistWeights(nextWeights);
    setPendingImport(null);
    setStatusMessage('Preferences restored from backup.');
  }, [pendingImport, persistLists, persistPreferences, persistWeights]);

  const cancelImport = useCallback(() => {
    setPendingImport(null);
  }, []);

  const visibleCols = useMemo(
    () => getVisibleColumns(filters.mode, personalEnabled),
    [filters.mode, personalEnabled]
  );

  const rangeInfo = useMemo(
    () => parseRatingRanges(ratingRanges, visibleCols),
    [ratingRanges, visibleCols]
  );

  const deferredWeights = useDeferredValue(weights);
  const deferredQuery = useDeferredValue(filters.query);

  const deferredFilters = useMemo(
    () => (deferredQuery === filters.query ? filters : { ...filters, query: deferredQuery }),
    [filters, deferredQuery]
  );

  const allRows = useMemo(
    () =>
      RAW_CHAIRS.map((chair, idx) =>
        computeChairRow(chair, idx, todayStr, deferredWeights, personalEnabled, points[chair[0]] ?? 0)
      ),
    [todayStr, deferredWeights, personalEnabled, points]
  );

  const { rows: filteredRows, invalidPrice } = useMemo(
    () =>
      filterAndSortChairs(
        allRows,
        deferredFilters,
        rangeInfo,
        favs,
        hiddenNames,
        picked,
        sortCol,
        sortDir
      ),
    [allRows, deferredFilters, rangeInfo, favs, hiddenNames, picked, sortCol, sortDir]
  );

  const comparedChairs = useMemo(
    () => allRows.filter((r) => picked.has(r.name)),
    [allRows, picked]
  );

  const weightSum = useMemo(() => weights.reduce((a, b) => a + b, 0), [weights]);

  return {
    totalCount: RAW_CHAIRS.length,
    allRows,
    filteredRows,
    comparedChairs,
    visibleCols,
    rangeInfo,
    invalidPrice,
    theme,
    setTheme,
    weights,
    weightSum,
    updateWeight,
    applyWeightPreset,
    resetWeightsOnly,
    personalEnabled,
    togglePersonalEnabled,
    points,
    adjustPoints,
    favs,
    hiddenNames,
    picked,
    toggleFav,
    toggleHidden,
    togglePicked,
    clearPicked,
    filters,
    updateFilter,
    ratingRanges,
    updateRatingRange,
    clearRatingRanges,
    sortCol,
    sortDir,
    handleSort,
    resetAll,
    statusMessage,
    saveWarning,
    exportPreferences,
    parseImportFile,
    pendingImport,
    confirmImport,
    cancelImport,
  };
}
