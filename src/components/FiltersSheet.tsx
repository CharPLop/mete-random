import { Sheet } from './Sheet';
import { Chip } from './Chip';
import { filterPool } from '../lib/pick';
import { useAppStore } from '../store/useAppStore';
import type { CategoryFilter, ScopeFilter } from '../types/destination';

const CATEGORY_TABS: ReadonlyArray<{ id: CategoryFilter; label: string }> = [
  { id: 'tutte', label: 'Tutte' },
  { id: 'citta', label: 'Citta' },
  { id: 'mare', label: 'Mare' },
  { id: 'montagna', label: 'Montagna' },
];

const SCOPE_TABS: ReadonlyArray<{ id: ScopeFilter; label: string }> = [
  { id: 'ovunque', label: 'Ovunque' },
  { id: 'italia', label: 'Italia' },
  { id: 'europa', label: 'Europa' },
  { id: 'mondo', label: 'Mondo' },
];

interface FiltersSheetProps {
  open: boolean;
  onClose: () => void;
}

/** Etichetta compatta mostrata nella pillola, in tutti e tre i temi. */
export function filtersLabel(
  category: CategoryFilter,
  scope: ScopeFilter,
  excludeVisited: boolean,
): string {
  const cat = CATEGORY_TABS.find((t) => t.id === category)?.label ?? 'Tutte';
  const sco = SCOPE_TABS.find((t) => t.id === scope)?.label ?? 'Ovunque';
  return `${cat} · ${sco}${excludeVisited ? ' · senza visitate' : ''}`;
}

export function FiltersSheet({ open, onClose }: FiltersSheetProps) {
  const filters = useAppStore((s) => s.filters);
  const setFilters = useAppStore((s) => s.setFilters);
  const destinations = useAppStore((s) => s.destinations);

  const pool = filterPool(destinations, filters);
  const legend = 'mb-2 block text-xs font-bold uppercase tracking-wider text-muted';

  return (
    <Sheet
      open={open}
      title="Filtri"
      onClose={onClose}
      footer={
        <button
          type="button"
          onClick={onClose}
          className="mb-2 w-full rounded-2xl bg-accent py-4 font-display text-lg uppercase tracking-wide text-accent-fg"
        >
          {pool.length} mete nel sorteggio
        </button>
      }
    >
      <div className="space-y-5">
        <div>
          <span className={legend}>Tipo</span>
          <div className="flex flex-wrap gap-2">
            {CATEGORY_TABS.map((t) => (
              <Chip
                key={t.id}
                label={t.label}
                active={filters.category === t.id}
                onClick={() => setFilters({ category: t.id })}
              />
            ))}
          </div>
        </div>

        <div>
          <span className={legend}>Ambito</span>
          <div className="flex flex-wrap gap-2">
            {SCOPE_TABS.map((t) => (
              <Chip
                key={t.id}
                label={t.label}
                active={filters.scope === t.id}
                onClick={() => setFilters({ scope: t.id })}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setFilters({ excludeVisited: !filters.excludeVisited })}
          className="flex w-full items-center justify-between rounded-xl border border-line bg-surface px-4 py-3"
        >
          <span className="text-sm font-semibold text-fg">Escludi dove sono gia stato</span>
          <span
            className={`relative h-7 w-12 rounded-full transition-colors ${
              filters.excludeVisited ? 'bg-accent' : 'bg-line'
            }`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-surface transition-all ${
                filters.excludeVisited ? 'left-6' : 'left-1'
              }`}
            />
          </span>
        </button>
      </div>
    </Sheet>
  );
}
