import { useEffect, useMemo, useState } from 'react';
import { FiltersSheet } from '../../components/FiltersSheet';
import { SelectionSheet } from '../../components/SelectionSheet';
import { useDraw } from '../../hooks/useDraw';
import { filterPool, mapsUrl, vibrate } from '../../lib/pick';
import { scaleFor } from '../../lib/textScale';
import { COLORE_BG, setStatusBarColor } from '../../lib/theme';
import { useAppStore } from '../../store/useAppStore';
import { CATEGORY_LABEL } from '../../types/destination';
import { THEMES } from '../../types/theme';
import type { ExtractScreenProps } from './types';

const IDLE_BG = '#0A0A0A';
const INK = '#0A0A0A';

export function ColoreExtract({ onNavigate }: ExtractScreenProps) {
  const destinations = useAppStore((s) => s.destinations);
  const filters = useAppStore((s) => s.filters);
  const resultId = useAppStore((s) => s.resultId);
  const toggleVisited = useAppStore((s) => s.toggleVisited);
  const selectionIds = useAppStore((s) => s.selectionIds);

  const { spinning, spinKey, run } = useDraw(THEMES.colore.spinMs);
  const [filtersOpen, setFiltersOpen] = useState<boolean>(false);
  const [pickOpen, setPickOpen] = useState<boolean>(false);
  const [customMode, setCustomMode] = useState<boolean>(false);

  const pool = useMemo(() => filterPool(destinations, filters), [destinations, filters]);
  const result = useMemo(
    () => destinations.find((d) => d.id === resultId) ?? null,
    [destinations, resultId],
  );

  const bg = result && !spinning ? COLORE_BG[result.category] : IDLE_BG;
  const onColor = result && !spinning;

  /* la barra di stato dell'iPhone si tinge insieme allo schermo */
  useEffect(() => {
    setStatusBarColor(bg);
    return () => setStatusBarColor(THEMES.colore.themeColor);
  }, [bg]);

  const ink = onColor ? INK : 'var(--color-fg)';
  const dim = onColor ? 'rgba(10,10,10,.55)' : 'var(--color-muted)';
  const size = result ? scaleFor('colore', result.name) : 42;

  return (
    <div
      className="safe-top safe-bottom flex h-full flex-col transition-colors duration-300"
      style={{ background: bg }}
    >
      <header
        className="flex h-12.5 flex-none items-center justify-between px-5.5 text-[11px] uppercase tracking-[0.2em]"
        style={{ color: dim }}
      >
        <button type="button" onClick={() => setFiltersOpen(true)}>
          Filtri ▾
        </button>
        <span style={{ color: ink }}>Mete</span>
        <span className="flex gap-2.5">
          <button type="button" onClick={() => onNavigate('mete')}>
            Lista
          </button>
          <button type="button" onClick={() => onNavigate('dati')}>
            Dati
          </button>
        </span>
      </header>

      <div className="flex min-h-0 flex-1 flex-col justify-center px-5.5">
        {!result && !spinning && (
          <div className="flex flex-col items-center gap-5">
            <span
              className="font-display leading-[0.8]"
              style={{ fontSize: 230, color: '#1C1C1C' }}
            >
              ?
            </span>
            <span
              className="text-[12.5px] uppercase tracking-[0.22em]"
              style={{ color: 'var(--color-muted)' }}
            >
              {pool.length} mete nel sorteggio
            </span>
          </div>
        )}

        {spinning && (
          <span
            className="anim-flick-fast font-display leading-[0.86]"
            style={{ fontSize: 110, color: '#1C1C1C' }}
          >
            ▊▊▊▊
            <br />
            ▊▊▊
          </span>
        )}

        {result && !spinning && (
          <div key={spinKey}>
            <div
              className="anim-rise text-xs font-medium uppercase tracking-[0.24em]"
              style={{ color: dim, animationDelay: '0.18s' }}
            >
              {CATEGORY_LABEL[result.category]} · {result.country}
            </div>

            <div
              className="anim-slam mt-3.5 font-display uppercase"
              style={{
                fontSize: size,
                lineHeight: 0.84,
                color: ink,
                wordBreak: 'break-word',
              }}
            >
              {result.name}
            </div>

            <div
              className="anim-rise mt-5 inline-flex items-center rounded-full border-2 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.16em]"
              style={{ color: ink, borderColor: ink, animationDelay: '0.3s' }}
            >
              {result.visited ? 'Gia vista' : 'Da fare'}
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-none flex-col gap-3 px-5.5">
        {result && !spinning && (
          <div className="anim-rise flex gap-2.5" style={{ animationDelay: '0.38s' }}>
            <a
              href={mapsUrl(result.name, result.country)}
              target="_blank"
              rel="noreferrer"
              className="flex h-14 flex-1 items-center justify-center rounded-2xl text-sm font-medium"
              style={{ background: INK, color: '#F2F2F2' }}
            >
              Apri su Maps
            </a>
            <button
              type="button"
              onClick={() => {
                toggleVisited(result.id);
                vibrate(12);
              }}
              className="flex h-14 flex-1 items-center justify-center rounded-2xl border-2 text-sm font-medium"
              style={{ borderColor: INK, color: INK }}
            >
              {result.visited ? 'Non ci sono stato' : 'Ci sono stato'}
            </button>
          </div>
        )}

        <p className="text-center text-[11.5px] uppercase tracking-[0.2em]" style={{ color: dim }}>
          {customMode
            ? `${selectionIds.length} mete nella rosa`
            : `${pool.length} mete nel sorteggio`}
        </p>

        <button
          type="button"
          onClick={() => (customMode ? run(selectionIds) : run())}
          disabled={customMode ? selectionIds.length < 2 : pool.length === 0}
          className="h-22 rounded-2xl font-display text-4xl tracking-[0.06em] transition-transform active:scale-[0.98] disabled:opacity-40"
          style={{
            background: onColor ? INK : '#F2F2F2',
            color: onColor ? bg : INK,
          }}
        >
          {spinning ? '· · ·' : result ? 'RIGIRA' : 'ESTRAI'}
        </button>

        <button
          type="button"
          onClick={() => setPickOpen(true)}
          className="text-center text-xs uppercase tracking-[0.14em]"
          style={{ color: dim }}
        >
          {customMode ? 'Modifica la rosa' : 'Estrazione personalizzata'}
        </button>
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
