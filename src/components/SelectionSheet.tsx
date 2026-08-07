import { useMemo, useState } from 'react';
import { Sheet } from './Sheet';
import { useAppStore } from '../store/useAppStore';
import { toSlug } from '../lib/slug';
import { CATEGORY_LABEL, SCOPE_LABEL } from '../types/destination';
import type { Category } from '../types/destination';

interface SelectionSheetProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (ids: string[]) => void;
}

const TABS: ReadonlyArray<{ id: Category | 'tutte'; label: string }> = [
  { id: 'tutte', label: 'Tutte' },
  { id: 'citta', label: 'Citta' },
  { id: 'mare', label: 'Mare' },
  { id: 'montagna', label: 'Montagna' },
];

/** Estrazione personalizzata: scegli tu la rosa, poi la app pesca tra quelle. */
export function SelectionSheet({ open, onClose, onConfirm }: SelectionSheetProps) {
  const destinations = useAppStore((s) => s.destinations);
  const selectionIds = useAppStore((s) => s.selectionIds);
  const toggleSelection = useAppStore((s) => s.toggleSelection);
  const clearSelection = useAppStore((s) => s.clearSelection);

  const [query, setQuery] = useState<string>('');
  const [tab, setTab] = useState<Category | 'tutte'>('tutte');

  const visible = useMemo(() => {
    const q = toSlug(query);
    return destinations
      .filter((d) => (tab === 'tutte' ? true : d.category === tab))
      .filter((d) => (q.length === 0 ? true : d.slug.includes(q) || toSlug(d.country).includes(q)))
      .sort((a, b) => a.name.localeCompare(b.name, 'it'));
  }, [destinations, query, tab]);

  const count = selectionIds.length;

  return (
    <Sheet
      open={open}
      title="Scegli la rosa"
      onClose={onClose}
      footer={
        <div className="mb-2 flex gap-2">
          <button
            type="button"
            onClick={clearSelection}
            disabled={count === 0}
            className="rounded-2xl border border-line bg-surface px-4 py-4 text-sm font-semibold text-muted disabled:opacity-40"
          >
            Svuota
          </button>
          <button
            type="button"
            onClick={() => onConfirm(selectionIds)}
            disabled={count < 2}
            className="flex-1 rounded-2xl bg-accent py-4 font-display text-lg uppercase tracking-wide text-accent-fg disabled:opacity-40"
          >
            {count < 2 ? 'Scegline almeno 2' : `Pesca tra ${count}`}
          </button>
        </div>
      }
    >
      <input
        className="mb-3 w-full rounded-xl border border-line bg-surface px-4 py-3 text-base text-fg outline-none"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Cerca meta o paese"
        autoComplete="off"
      />

      <div className="no-scrollbar -mx-5 mb-3 flex gap-2 overflow-x-auto px-5">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`shrink-0 rounded-full border px-3.5 py-2 text-sm font-semibold ${
              tab === t.id ? 'border-accent bg-accent text-accent-fg' : 'border-line bg-surface text-muted'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <ul className="space-y-1.5">
        {visible.map((d) => {
          const checked = selectionIds.includes(d.id);
          return (
            <li key={d.id}>
              <button
                type="button"
                onClick={() => toggleSelection(d.id)}
                className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left ${
                  checked ? 'border-accent bg-accent/10' : 'border-line bg-surface'
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 ${
                    checked ? 'border-accent bg-accent text-accent-fg' : 'border-line'
                  }`}
                >
                  {checked && (
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold text-fg">{d.name}</span>
                  <span className="block truncate text-xs text-muted">
                    {CATEGORY_LABEL[d.category]} · {SCOPE_LABEL[d.scope]} · {d.country}
                    {d.visited ? ' · gia visitata' : ''}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
        {visible.length === 0 && (
          <li className="py-10 text-center text-sm text-muted">Nessuna meta con questi filtri.</li>
        )}
      </ul>
    </Sheet>
  );
}
