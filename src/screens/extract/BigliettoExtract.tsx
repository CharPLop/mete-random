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

export function BigliettoExtract({ onNavigate }: ExtractScreenProps) {
  const destinations = useAppStore((s) => s.destinations);
  const filters = useAppStore((s) => s.filters);
  const resultId = useAppStore((s) => s.resultId);
  const toggleVisited = useAppStore((s) => s.toggleVisited);
  const selectionIds = useAppStore((s) => s.selectionIds);

  const { spinning, spinKey, run } = useDraw(THEMES.biglietto.spinMs);
  const [filtersOpen, setFiltersOpen] = useState<boolean>(false);
  const [pickOpen, setPickOpen] = useState<boolean>(false);
  const [customMode, setCustomMode] = useState<boolean>(false);
  const [ticketNo, setTicketNo] = useState<number>(1);

  const pool = useMemo(() => filterPool(destinations, filters), [destinations, filters]);
  const result = useMemo(
    () => destinations.find((d) => d.id === resultId) ?? null,
    [destinations, resultId],
  );

  const size = result ? scaleFor('biglietto', result.name) : 40;

  const fire = (ids?: string[]): void => {
    setTicketNo((n) => n + 1);
    run(ids);
  };

  return (
    <div className="safe-top safe-bottom flex h-full flex-col px-6.5">
      <header className="flex h-13 flex-none items-baseline justify-between">
        <span className="font-display text-2xl text-fg">Mete</span>
        <div className="flex gap-4.5 text-xs uppercase tracking-[0.14em] text-muted">
          <button type="button" onClick={() => onNavigate('mete')}>
            Lista
          </button>
          <button type="button" onClick={() => onNavigate('dati')}>
            Dati
          </button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 items-center justify-center py-2">
        {!result && !spinning && (
          <div className="flex h-100 w-full flex-col items-center justify-center gap-3.5 rounded border border-dashed border-line bg-surface/40">
            <span className="font-display text-4xl italic text-muted/70">nessuna meta</span>
            <span className="text-[11px] uppercase tracking-[0.24em] text-muted/70">
              il biglietto e ancora bianco
            </span>
          </div>
        )}

        {spinning && (
          <div className="flex h-100 w-full items-center justify-center rounded border border-line bg-surface">
            <span className="anim-flick-fast font-display text-7xl text-muted/50">· · ·</span>
          </div>
        )}

        {result && !spinning && (
          <div
            key={spinKey}
            className="anim-rise relative w-full overflow-hidden rounded bg-surface"
            style={{ boxShadow: '0 2px 0 var(--color-line), 0 14px 34px rgba(0,0,0,.10)' }}
          >
            <div className="flex justify-between px-7 pt-8 text-[10.5px] uppercase tracking-[0.26em] text-muted">
              <span>Estrazione</span>
              <span>N° {String(ticketNo).padStart(2, '0')}</span>
            </div>

            <div
              className="px-7 pb-1.5 pt-4 font-display text-fg"
              style={{ fontSize: size, lineHeight: 0.94, textWrap: 'balance' }}
            >
              {result.name}
            </div>

            <div className="px-7 pb-6 text-xs uppercase tracking-[0.24em] text-citta">
              {result.country} · {CATEGORY_LABEL[result.category]}
            </div>

            <div className="relative border-t border-dashed border-line">
              <span className="absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full bg-bg" />
              <span className="absolute -right-2.5 -top-2.5 h-5 w-5 rounded-full bg-bg" />
            </div>

            <div className="flex gap-2.5 px-7 pb-7 pt-5.5">
              <a
                href={mapsUrl(result.name, result.country)}
                target="_blank"
                rel="noreferrer"
                className="flex h-12.5 flex-1 items-center justify-center rounded-full bg-citta text-sm font-medium text-surface"
              >
                Apri su Maps
              </a>
              <button
                type="button"
                onClick={() => {
                  toggleVisited(result.id);
                  vibrate(12);
                }}
                className="flex h-12.5 flex-1 items-center justify-center rounded-full border-[1.5px] border-fg text-sm font-medium text-fg"
              >
                {result.visited ? 'Non ci sono stato' : 'Ci sono stato'}
              </button>
            </div>

            <div
              className="anim-stamp absolute right-5 top-36 rounded-lg border-[3px] px-3 py-1.5 text-[13px] font-bold uppercase tracking-[0.14em] opacity-80"
              style={{
                color: result.visited ? 'var(--color-muted)' : 'var(--color-accent)',
                borderColor: result.visited ? 'var(--color-muted)' : 'var(--color-accent)',
              }}
            >
              {result.visited ? 'Gia vista' : 'Da fare'}
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-none flex-col gap-4 pt-4">
        <button
          type="button"
          onClick={() => setFiltersOpen(true)}
          className="flex items-center justify-center gap-2 text-[12.5px] text-muted"
        >
          <span className="border-b border-line pb-0.5">
            {filtersLabel(filters.category, filters.scope, filters.excludeVisited).toLowerCase()}
          </span>
          <span className="text-[11px] text-accent">▾</span>
        </button>

        <p className="text-center text-[11px] uppercase tracking-[0.22em] text-muted">
          {customMode
            ? `${selectionIds.length} mete nella rosa`
            : `${pool.length} mete nel sorteggio`}
        </p>

        <button
          type="button"
          onClick={() => (customMode ? fire(selectionIds) : fire())}
          disabled={customMode ? selectionIds.length < 2 : pool.length === 0}
          className="h-19.5 rounded-full bg-fg text-xl font-semibold tracking-[0.3em] text-bg transition-transform active:scale-[0.98] disabled:opacity-40"
        >
          {spinning ? '· · ·' : result ? 'RIGIRA' : 'ESTRAI'}
        </button>

        <button
          type="button"
          onClick={() => setPickOpen(true)}
          className="text-center text-[13px] text-muted underline underline-offset-4"
        >
          {customMode ? 'Modifica la rosa' : 'Estrazione personalizzata'}
        </button>

        {customMode && (
          <button
            type="button"
            onClick={() => setCustomMode(false)}
            className="text-center text-xs text-muted/70"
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
          fire(ids);
        }}
      />
    </div>
  );
}
