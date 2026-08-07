import { useState } from 'react';
import { Sheet } from './Sheet';
import { useAppStore } from '../store/useAppStore';
import {
  CATEGORIES,
  CATEGORY_LABEL,
  PRIORITY_LABEL,
  SCOPES,
  SCOPE_LABEL,
} from '../types/destination';
import type { Category, Destination, Priority, Scope } from '../types/destination';

interface DestinationFormProps {
  open: boolean;
  editing: Destination | null;
  onClose: () => void;
}

const PRIORITIES: readonly Priority[] = [1, 2, 3] as const;

export function DestinationForm({ open, editing, onClose }: DestinationFormProps) {
  const addDestination = useAppStore((s) => s.addDestination);
  const updateDestination = useAppStore((s) => s.updateDestination);

  const [name, setName] = useState<string>(editing?.name ?? '');
  const [country, setCountry] = useState<string>(editing?.country ?? '');
  const [category, setCategory] = useState<Category>(editing?.category ?? 'citta');
  const [scope, setScope] = useState<Scope>(editing?.scope ?? 'europa');
  const [priority, setPriority] = useState<Priority>(editing?.priority ?? 2);
  const [visited, setVisited] = useState<boolean>(editing?.visited ?? false);
  const [note, setNote] = useState<string>(editing?.note ?? '');
  const [error, setError] = useState<string | null>(null);

  const handleSave = (): void => {
    if (name.trim().length === 0) {
      setError('Serve un nome.');
      return;
    }
    const payload = { name, country, category, scope, priority, visited, note: note.trim() };
    const result = editing
      ? updateDestination(editing.id, payload)
      : addDestination(payload);

    if (!result.ok) {
      setError(
        result.reason === 'duplicate'
          ? `${result.existing.name} e' gia in lista (${CATEGORY_LABEL[result.existing.category]}).`
          : 'Meta non trovata.',
      );
      return;
    }
    onClose();
  };

  const fieldClass =
    'w-full rounded-xl border border-line bg-surface px-4 py-3 text-base text-fg outline-none placeholder:text-muted/60';
  const legendClass = 'mb-2 block text-xs font-bold uppercase tracking-wider text-muted';

  return (
    <Sheet
      open={open}
      title={editing ? 'Modifica meta' : 'Nuova meta'}
      onClose={onClose}
      footer={
        <button
          type="button"
          onClick={handleSave}
          className="mb-2 w-full rounded-2xl bg-accent py-4 font-display text-lg uppercase tracking-wide text-accent-fg"
        >
          {editing ? 'Salva' : 'Aggiungi'}
        </button>
      }
    >
      <div className="space-y-5">
        <div>
          <label className={legendClass} htmlFor="nome">
            Nome
          </label>
          <input
            id="nome"
            className={fieldClass}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError(null);
            }}
            placeholder="Lisbona"
            autoComplete="off"
            autoCapitalize="words"
          />
        </div>

        <div>
          <label className={legendClass} htmlFor="paese">
            Paese
          </label>
          <input
            id="paese"
            className={fieldClass}
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="Portogallo"
            autoComplete="off"
          />
        </div>

        <div>
          <span className={legendClass}>Tipo</span>
          <div className="grid grid-cols-3 gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`rounded-xl border py-3 text-sm font-semibold ${
                  category === c ? 'border-accent bg-accent text-accent-fg' : 'border-line bg-surface text-fg'
                }`}
              >
                {CATEGORY_LABEL[c]}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className={legendClass}>Ambito</span>
          <div className="grid grid-cols-3 gap-2">
            {SCOPES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setScope(s)}
                className={`rounded-xl border py-3 text-sm font-semibold ${
                  scope === s ? 'border-accent bg-accent text-accent-fg' : 'border-line bg-surface text-fg'
                }`}
              >
                {SCOPE_LABEL[s]}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className={legendClass}>Quanto ci tieni</span>
          <div className="grid grid-cols-3 gap-2">
            {PRIORITIES.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPriority(p)}
                className={`rounded-xl border py-3 text-sm font-semibold ${
                  priority === p ? 'border-accent bg-accent text-accent-fg' : 'border-line bg-surface text-fg'
                }`}
              >
                {PRIORITY_LABEL[p]}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted">
            Pesa l'estrazione: le mete a cui tieni escono piu spesso.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setVisited(!visited)}
          className="flex w-full items-center justify-between rounded-xl border border-line bg-surface px-4 py-3"
        >
          <span className="text-sm font-semibold text-fg">Ci sono gia stato</span>
          <span
            className={`relative h-7 w-12 rounded-full transition-colors ${
              visited ? 'bg-accent' : 'bg-line'
            }`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-surface transition-all ${
                visited ? 'left-6' : 'left-1'
              }`}
            />
          </span>
        </button>

        <div>
          <label className={legendClass} htmlFor="nota">
            Nota
          </label>
          <textarea
            id="nota"
            className={`${fieldClass} min-h-20 resize-none`}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Volo diretto da Bergamo, 2 ore"
          />
        </div>

        {error && (
          <p className="rounded-xl bg-accent/20 px-4 py-3 text-sm font-semibold text-fg">{error}</p>
        )}
      </div>
    </Sheet>
  );
}
