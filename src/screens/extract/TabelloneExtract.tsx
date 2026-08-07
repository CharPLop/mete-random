import { useMemo, useState } from 'react';
import { FiltersSheet, filtersLabel } from '../../components/FiltersSheet';
import { SelectionSheet } from '../../components/SelectionSheet';
import { useDraw } from '../../hooks/useDraw';
import { filterPool, mapsUrl, vibrate } from '../../lib/pick';
import { scaleFor } from '../../lib/textScale';
import { useAppStore } from '../../store/useAppStore';
import { CATEGORY_LABEL } from '../../types/destination';
import { THEMES } from '../../types/theme';
import type { ExtractScreenProps } from './types';

const IDLE_TILES = [0, 1, 2, 3, 4, 5];

export function TabelloneExtract({ onNavigate }: ExtractScreenProps) {
  const destinations = useAppStore((s) => s.destinations);
  const filters = useAppStore((s) => s.filters);
  const resultId = useAppStore((s) => s.resultId);
  const toggleVisited = useAppStore((s) => s.toggleVisited);
  const selectionIds = useAppStore((s) => s.selectionIds);

  const { spinning, spinKey, run } = useDraw(THEMES.tabellone.spinMs);
  const [filtersOpen, setFiltersOpen] = useState<boolean>(false);
  const [pickOpen, setPickOpen] = useState<boolean>(false);
  const [customMode, setCustomMode] = useState<boolean>(false);

  const pool = useMemo(() => filterPool(destinations, filters), [destinations, filters]);
  const result = useMemo(
    () => destinations.find((d) => d.id === resultId) ?? null,
    [destinations, resultId],
  );

  const letters = result ? result.name.toUpperCase().split('') : [];
  const size = result ? scaleFor('tabellone', result.name) : 40;

  return (
    <div className="safe-top safe-bottom flex h-full flex-col px-6">
      <header className="flex h-13 flex-none items-center justify-between">
        <span className="text-xs font-semibold tracking-[0.34em] text-accent">METE</span>
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('mete')}
            aria-label="Lista mete"
            className="flex h-9.5 w-9.5 items-center justify-center rounded-xl bg-surface text-muted"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('dati')}
            aria-label="Dati"
            className="flex h-9.5 w-9.5 items-center justify-center rounded-xl bg-surface text-muted"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v4l3 2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <button
        type="button"
        onClick={() => setFiltersOpen(true)}
        className="mt-2 flex h-11 flex-none items-center gap-2.5 rounded-xl border border-line bg-surface px-4"
      >
        <span className="truncate text-[11px] uppercase tracking-[0.1em] text-muted">
          {filtersLabel(filters.category, filters.scope, filters.excludeVisited)}
        </span>
        <span className="ml-auto shrink-0 text-[11px] text-accent">MODIFICA</span>
      </button>

      <div className="flex min-h-0 flex-1 flex-col justify-center gap-6">
        {!result && !spinning && (
          <>
            <p className="text-center text-[11px] tracking-[0.32em] text-muted/60">
              PROSSIMA PARTENZA
            </p>
            <div className="flex justify-center gap-1.5">
              {IDLE_TILES.map((i) => (
                <div
                  key={i}
                  className="anim-flick relative h-18 w-13 rounded-md border-t border-line bg-surface"
                  style={{ animationDelay: `${i * 140}ms` }}
                >
                  <div className="absolute inset-x-0 top-1/2 h-px bg-bg" />
                </div>
              ))}
            </div>
          </>
        )}

        {spinning && (
          <div className="flex h-30 items-center justify-center gap-1.5">
            {IDLE_TILES.map((i) => (
              <div
                key={i}
                className="anim-flick-fast h-18 w-13 rounded-md bg-line"
                style={{ animationDelay: `${i * 40}ms` }}
              />
            ))}
          </div>
        )}

        {result && !spinning && (
          <div key={spinKey} className="flex flex-col gap-5">
            <p className="text-center text-[11px] tracking-[0.32em] text-accent">DESTINAZIONE</p>

            <div className="flex flex-wrap justify-center gap-1" style={{ perspective: '700px' }}>
              {letters.map((c, i) =>
                c === ' ' ? (
                  <span key={i} style={{ width: size * 0.28 }} />
                ) : (
                  <span
                    key={i}
                    className="flap-tile rounded-md border-t border-line bg-surface text-center font-display text-accent"
                    style={{
                      fontSize: size,
                      lineHeight: 0.95,
                      padding: '6px 6px 10px',
                      minWidth: size * 0.66,
                      animationDelay: `${i * 55}ms`,
                    }}
                  >
                    {c}
                  </span>
                ),
              )}
            </div>

            <div className="anim-rise flex justify-center" style={{ animationDelay: '0.55s' }}>
              <dl className="flex border-y border-line py-2.5 text-[12px] tracking-[0.14em] text-muted">
                <dd className="w-32 truncate px-1 text-center">{result.country}</dd>
                <dd className="w-24 border-x border-line px-1 text-center">
                  {CATEGORY_LABEL[result.category].toUpperCase()}
                </dd>
                <dd className={`w-26 px-1 text-center ${result.visited ? 'text-muted' : 'text-accent'}`}>
                  {result.visited ? 'GIA VISTA' : 'DA FARE'}
                </dd>
              </dl>
            </div>

            <div className="anim-rise flex gap-2.5" style={{ animationDelay: '0.65s' }}>
              <a
                href={mapsUrl(result.name, result.country)}
                target="_blank"
                rel="noreferrer"
                className="flex h-13 flex-1 items-center justify-center rounded-xl border border-line text-[12px] tracking-[0.1em] text-fg"
              >
                APRI SU MAPS
              </a>
              <button
                type="button"
                onClick={() => {
                  toggleVisited(result.id);
                  vibrate(12);
                }}
                className="flex h-13 flex-1 items-center justify-center rounded-xl border border-line text-[12px] tracking-[0.1em] text-fg"
              >
                {result.visited ? 'NON CI SONO STATO' : 'CI SONO STATO'}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-none flex-col gap-3.5 pt-2">
        <p className="text-center text-[12px] tracking-[0.16em] text-muted">
          {customMode
            ? `${selectionIds.length} METE NELLA ROSA`
            : `${pool.length} METE NEL SORTEGGIO`}
        </p>

        <button
          type="button"
          onClick={() => (customMode ? run(selectionIds) : run())}
          disabled={customMode ? selectionIds.length < 2 : pool.length === 0}
          className="h-19 rounded-2xl bg-accent font-display text-3xl tracking-[0.14em] text-accent-fg transition-transform active:translate-y-1 disabled:opacity-40"
          style={{ boxShadow: '0 6px 0 var(--color-accent-deep)' }}
        >
          {spinning ? '...' : result ? 'RIGIRA' : 'ESTRAI'}
        </button>

        <button
          type="button"
          onClick={() => setPickOpen(true)}
          className="text-center text-[12px] tracking-[0.1em] text-muted underline underline-offset-4"
        >
          {customMode ? 'Modifica la rosa' : 'Estrazione personalizzata'}
        </button>

        {customMode && (
          <button
            type="button"
            onClick={() => setCustomMode(false)}
            className="text-center text-[11px] tracking-[0.1em] text-muted/70"
          >
            Torna a tutte le mete
          </button>
        )}
      </div>

      <FiltersSheet open={filtersOpen} onClose={() => setFiltersOpen(false)} />
      <SelectionSheet
        open={pickOpen}
        onClose={() => setPickOpen(false)}
        onConfirm={(ids) => {
          setPickOpen(false);
          setCustomMode(true);
          run(ids);
        }}
      />
    </div>
  );
}
