import { useMemo, useState } from 'react';
import { SplitFlapBoard } from '../components/SplitFlapBoard';
import { Chip } from '../components/Chip';
import { SelectionSheet } from '../components/SelectionSheet';
import { filterPool, mapsUrl, prefersReducedMotion, vibrate } from '../lib/pick';
import { useAppStore } from '../store/useAppStore';
import { CATEGORY_LABEL } from '../types/destination';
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

export function ExtractScreen() {
  const destinations = useAppStore((s) => s.destinations);
  const filters = useAppStore((s) => s.filters);
  const setFilters = useAppStore((s) => s.setFilters);
  const resultId = useAppStore((s) => s.resultId);
  const draw = useAppStore((s) => s.draw);
  const toggleVisited = useAppStore((s) => s.toggleVisited);
  const selectionIds = useAppStore((s) => s.selectionIds);

  const [spinKey, setSpinKey] = useState<number>(0);
  const [animate, setAnimate] = useState<boolean>(false);
  const [sheetOpen, setSheetOpen] = useState<boolean>(false);
  const [customMode, setCustomMode] = useState<boolean>(false);

  const pool = useMemo(() => filterPool(destinations, filters), [destinations, filters]);
  const result = useMemo(
    () => destinations.find((d) => d.id === resultId) ?? null,
    [destinations, resultId],
  );

  const run = (ids?: string[]): void => {
    const winner = draw(ids);
    if (!winner) return;
    setAnimate(!prefersReducedMotion());
    setSpinKey((k) => k + 1);
    vibrate([8, 40, 8]);
  };

  const boardText = result ? result.name : 'DOVE ANDIAMO';

  return (
    <div className="pb-28">
      {/* Tabellone */}
      <section className="safe-top bg-ink px-4 pb-6 text-white">
        <div className="mx-auto max-w-md">
          <p className="mb-4 flex items-center gap-2 font-display text-xs font-light uppercase tracking-[0.35em] text-amber/70">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber" />
            Partenze
          </p>

          <div className="min-h-32 py-2">
            <SplitFlapBoard text={boardText} spinKey={spinKey} animate={animate} />
          </div>

          <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 font-display text-[11px] uppercase tracking-widest">
            <div>
              <dt className="text-white/40">Paese</dt>
              <dd className="truncate text-amber">{result ? result.country : '—'}</dd>
            </div>
            <div>
              <dt className="text-white/40">Tipo</dt>
              <dd className="truncate text-amber">
                {result ? CATEGORY_LABEL[result.category] : '—'}
              </dd>
            </div>
            <div>
              <dt className="text-white/40">Stato</dt>
              <dd className="truncate text-amber">
                {result ? (result.visited ? 'Gia vista' : 'Da fare') : '—'}
              </dd>
            </div>
          </dl>

          {result && (
            <div className="mt-4 flex gap-2">
              <a
                href={mapsUrl(result.name, result.country)}
                target="_blank"
                rel="noreferrer"
                className="flex-1 rounded-xl border border-white/15 bg-white/5 py-3 text-center text-sm font-semibold text-white"
              >
                Apri su Maps
              </a>
              <button
                type="button"
                onClick={() => {
                  toggleVisited(result.id);
                  vibrate(12);
                }}
                className="flex-1 rounded-xl border border-white/15 bg-white/5 py-3 text-sm font-semibold text-white"
              >
                {result.visited ? 'Non ci sono stato' : 'Ci sono stato'}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Filtri */}
      <section className="mx-auto max-w-md px-4 py-5">
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">Tipo</p>
        <div className="no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4">
          {CATEGORY_TABS.map((t) => (
            <Chip
              key={t.id}
              label={t.label}
              active={filters.category === t.id}
              onClick={() => setFilters({ category: t.id })}
            />
          ))}
        </div>

        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">Ambito</p>
        <div className="no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4">
          {SCOPE_TABS.map((t) => (
            <Chip
              key={t.id}
              label={t.label}
              active={filters.scope === t.id}
              onClick={() => setFilters({ scope: t.id })}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setFilters({ excludeVisited: !filters.excludeVisited })}
          className="flex w-full items-center justify-between rounded-xl border border-line bg-surface px-4 py-3"
        >
          <span className="text-sm font-semibold">Escludi dove sono gia stato</span>
          <span
            className={`relative h-7 w-12 rounded-full transition-colors ${
              filters.excludeVisited ? 'bg-citta' : 'bg-line'
            }`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
                filters.excludeVisited ? 'left-6' : 'left-1'
              }`}
            />
          </span>
        </button>

        <p className="mt-3 text-center text-sm text-muted">
          {pool.length === 0
            ? 'Nessuna meta con questi filtri. Allargali o aggiungine una.'
            : `${pool.length} mete nel sorteggio`}
        </p>
      </section>

      {/* Azioni */}
      <section className="mx-auto max-w-md space-y-2 px-4">
        <button
          type="button"
          onClick={() => (customMode ? run(selectionIds) : run())}
          disabled={customMode ? selectionIds.length < 2 : pool.length === 0}
          className="w-full rounded-2xl bg-ink py-5 font-display text-2xl font-medium uppercase tracking-[0.15em] text-amber shadow-lg shadow-ink/20 transition-transform active:scale-[0.98] disabled:opacity-40"
        >
          {customMode ? `Rigira tra ${selectionIds.length}` : result ? 'Rigira' : 'Estrai'}
        </button>

        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          className="w-full rounded-2xl border border-line bg-surface py-3.5 text-sm font-semibold text-ink"
        >
          {customMode ? 'Modifica la rosa' : 'Estrazione personalizzata'}
        </button>

        {customMode && (
          <button
            type="button"
            onClick={() => setCustomMode(false)}
            className="w-full py-2 text-sm font-semibold text-muted underline underline-offset-4"
          >
            Torna a tutte le mete
          </button>
        )}
      </section>

      <SelectionSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        onConfirm={(ids) => {
          setSheetOpen(false);
          setCustomMode(true);
          run(ids);
        }}
      />
    </div>
  );
}
