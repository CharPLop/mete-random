import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { buildSeed } from '../data/seed';
import { filterPool, pickWeighted, pushRecent } from '../lib/pick';
import { cleanName, toSlug } from '../lib/slug';
import { idbStorage } from '../lib/storage';
import type { Destination, DestinationInput, Filters } from '../types/destination';
import { DEFAULT_THEME } from '../types/theme';
import type { ThemeId } from '../types/theme';

export type SaveResult =
  | { ok: true; item: Destination }
  | { ok: false; reason: 'duplicate'; existing: Destination }
  | { ok: false; reason: 'notfound' };

interface AppState {
  destinations: Destination[];
  filters: Filters;
  recentIds: string[];
  resultId: string | null;
  /** id selezionati per l'estrazione personalizzata */
  selectionIds: string[];
  theme: ThemeId;
  hydrated: boolean;

  setHydrated: () => void;
  setTheme: (theme: ThemeId) => void;
  setFilters: (patch: Partial<Filters>) => void;

  addDestination: (input: DestinationInput) => SaveResult;
  updateDestination: (id: string, patch: Partial<DestinationInput>) => SaveResult;
  removeDestination: (id: string) => void;
  toggleVisited: (id: string) => void;

  setSelection: (ids: string[]) => void;
  toggleSelection: (id: string) => void;
  clearSelection: () => void;

  /** estrae dal pool filtrato, o dalla selezione se passata */
  draw: (ids?: string[]) => Destination | null;
  clearResult: () => void;

  replaceAll: (items: Destination[]) => void;
  resetToSeed: () => void;
}

const DEFAULT_FILTERS: Filters = {
  category: 'tutte',
  scope: 'ovunque',
  excludeVisited: true,
};

function newId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return `d-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export const useAppStore = create<AppState>()(
  persist(
    (setState, getState) => ({
      destinations: [],
      filters: DEFAULT_FILTERS,
      recentIds: [],
      resultId: null,
      selectionIds: [],
      theme: DEFAULT_THEME,
      hydrated: false,

      setHydrated: () => setState({ hydrated: true }),

      setTheme: (theme) => setState({ theme }),

      setFilters: (patch) =>
        setState((state) => ({ filters: { ...state.filters, ...patch } })),

      addDestination: (input) => {
        const name = cleanName(input.name);
        const slug = toSlug(name);
        const existing = getState().destinations.find((d) => d.slug === slug);
        if (existing) return { ok: false, reason: 'duplicate', existing };

        const item: Destination = {
          ...input,
          id: newId(),
          name,
          slug,
          country: input.country.trim(),
          createdAt: Date.now(),
        };
        setState((state) => ({ destinations: [...state.destinations, item] }));
        return { ok: true, item };
      },

      updateDestination: (id, patch) => {
        const state = getState();
        const current = state.destinations.find((d) => d.id === id);
        if (!current) return { ok: false, reason: 'notfound' };

        const name = patch.name !== undefined ? cleanName(patch.name) : current.name;
        const slug = toSlug(name);
        const clash = state.destinations.find((d) => d.slug === slug && d.id !== id);
        if (clash) return { ok: false, reason: 'duplicate', existing: clash };

        const updated: Destination = { ...current, ...patch, name, slug };
        setState({
          destinations: state.destinations.map((d) => (d.id === id ? updated : d)),
        });
        return { ok: true, item: updated };
      },

      removeDestination: (id) =>
        setState((state) => ({
          destinations: state.destinations.filter((d) => d.id !== id),
          selectionIds: state.selectionIds.filter((x) => x !== id),
          recentIds: state.recentIds.filter((x) => x !== id),
          resultId: state.resultId === id ? null : state.resultId,
        })),

      toggleVisited: (id) =>
        setState((state) => ({
          destinations: state.destinations.map((d) =>
            d.id === id ? { ...d, visited: !d.visited } : d,
          ),
        })),

      setSelection: (ids) => setState({ selectionIds: ids }),

      toggleSelection: (id) =>
        setState((state) => ({
          selectionIds: state.selectionIds.includes(id)
            ? state.selectionIds.filter((x) => x !== id)
            : [...state.selectionIds, id],
        })),

      clearSelection: () => setState({ selectionIds: [] }),

      draw: (ids) => {
        const state = getState();
        const pool = ids
          ? state.destinations.filter((d) => ids.includes(d.id))
          : filterPool(state.destinations, state.filters);

        const winner = pickWeighted(pool, state.recentIds);
        if (!winner) {
          setState({ resultId: null });
          return null;
        }
        setState({
          resultId: winner.id,
          recentIds: pushRecent(state.recentIds, winner.id),
        });
        return winner;
      },

      clearResult: () => setState({ resultId: null }),

      replaceAll: (items) =>
        setState({ destinations: items, recentIds: [], resultId: null, selectionIds: [] }),

      resetToSeed: () =>
        setState({
          destinations: buildSeed(),
          recentIds: [],
          resultId: null,
          selectionIds: [],
        }),
    }),
    {
      name: 'mete-random-v1',
      storage: createJSONStorage(() => idbStorage),
      partialize: (state) => ({
        destinations: state.destinations,
        filters: state.filters,
        recentIds: state.recentIds,
        theme: state.theme,
      }),
      onRehydrateStorage: () => (state) => {
        if (!state) return;
        if (state.destinations.length === 0) state.resetToSeed();
        state.setHydrated();
      },
    },
  ),
);
