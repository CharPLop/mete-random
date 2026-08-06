import { useMemo, useState } from 'react';
import { Chip } from '../components/Chip';
import { DestinationForm } from '../components/DestinationForm';
import { toSlug } from '../lib/slug';
import { useAppStore } from '../store/useAppStore';
import { CATEGORY_COLOR, CATEGORY_LABEL, SCOPE_LABEL } from '../types/destination';
import type { CategoryFilter, Destination } from '../types/destination';

const TABS: ReadonlyArray<{ id: CategoryFilter; label: string }> = [
  { id: 'tutte', label: 'Tutte' },
  { id: 'citta', label: 'Citta' },
  { id: 'mare', label: 'Mare' },
  { id: 'montagna', label: 'Montagna' },
];

export function ListScreen() {
  const destinations = useAppStore((s) => s.destinations);
  const toggleVisited = useAppStore((s) => s.toggleVisited);
  const removeDestination = useAppStore((s) => s.removeDestination);

  const [query, setQuery] = useState<string>('');
  const [tab, setTab] = useState<CategoryFilter>('tutte');
  const [onlyTodo, setOnlyTodo] = useState<boolean>(false);
  const [formOpen, setFormOpen] = useState<boolean>(false);
  const [editing, setEditing] = useState<Destination | null>(null);

  const counts = useMemo(
    () => ({
      tutte: destinations.length,
      citta: destinations.filter((d) => d.category === 'citta').length,
      mare: destinations.filter((d) => d.category === 'mare').length,
      montagna: destinations.filter((d) => d.category === 'montagna').length,
    }),
    [destinations],
  );

  const visible = useMemo(() => {
    const q = toSlug(query);
    return destinations
      .filter((d) => (tab === 'tutte' ? true : d.category === tab))
      .filter((d) => (onlyTodo ? !d.visited : true))
      .filter((d) => (q.length === 0 ? true : d.slug.includes(q) || toSlug(d.country).includes(q)))
      .sort((a, b) => a.name.localeCompare(b.name, 'it'));
  }, [destinations, query, tab, onlyTodo]);

  const openNew = (): void => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (d: Destination): void => {
    setEditing(d);
    setFormOpen(true);
  };

  return (
    <div className="mx-auto max-w-md pb-28">
      <header className="safe-top sticky top-0 z-20 bg-paper/95 px-4 pb-3 backdrop-blur">
        <div className="mb-3 flex items-center justify-between">
          <h1 className="font-display text-2xl font-medium uppercase tracking-wide">Mete</h1>
          <button
            type="button"
            onClick={openNew}
            className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-amber"
          >
            + Aggiungi
          </button>
        </div>

        <input
          className="mb-3 w-full rounded-xl border border-line bg-surface px-4 py-3 text-base outline-none"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cerca meta o paese"
          autoComplete="off"
        />

        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
          {TABS.map((t) => (
            <Chip
              key={t.id}
              label={t.label}
              count={counts[t.id as keyof typeof counts]}
              active={tab === t.id}
              onClick={() => setTab(t.id)}
            />
          ))}
          <Chip label="Da fare" active={onlyTodo} onClick={() => setOnlyTodo(!onlyTodo)} />
        </div>
      </header>

      <ul className="space-y-1.5 px-4 pt-3">
        {visible.map((d) => (
          <li
            key={d.id}
            className="flex items-center gap-3 rounded-xl border border-line bg-surface px-3 py-3"
          >
            <span className={`h-9 w-1.5 shrink-0 rounded-full ${CATEGORY_COLOR[d.category]}`} />

            <button type="button" onClick={() => openEdit(d)} className="min-w-0 flex-1 text-left">
              <span
                className={`block truncate font-semibold ${d.visited ? 'text-muted line-through decoration-line' : ''}`}
              >
                {d.name}
              </span>
              <span className="block truncate text-xs text-muted">
                {CATEGORY_LABEL[d.category]} · {SCOPE_LABEL[d.scope]} · {d.country}
              </span>
            </button>

            <button
              type="button"
              onClick={() => toggleVisited(d.id)}
              aria-label={d.visited ? 'Segna come da fare' : 'Segna come visitata'}
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 ${
                d.visited ? 'border-citta bg-citta text-white' : 'border-line text-line'
              }`}
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => {
                if (window.confirm(`Elimino ${d.name}?`)) removeDestination(d.id);
              }}
              aria-label={`Elimina ${d.name}`}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M9 7V5h6v2M7 7l1 13h8l1-13" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </li>
        ))}

        {visible.length === 0 && (
          <li className="rounded-xl border border-dashed border-line px-4 py-12 text-center text-sm text-muted">
            Nessuna meta qui. Aggiungine una col tasto in alto.
          </li>
        )}
      </ul>

      {formOpen && (
        <DestinationForm
          key={editing?.id ?? 'nuova'}
          open={formOpen}
          editing={editing}
          onClose={() => setFormOpen(false)}
        />
      )}
    </div>
  );
}
