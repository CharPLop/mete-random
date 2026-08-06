import { useMemo, useRef, useState } from 'react';
import { downloadJson } from '../lib/storage';
import { useAppStore } from '../store/useAppStore';
import { toSlug } from '../lib/slug';
import { CATEGORIES, CATEGORY_LABEL } from '../types/destination';
import type { Destination } from '../types/destination';

function isDestination(value: unknown): value is Destination {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  return typeof v.name === 'string' && typeof v.category === 'string' && typeof v.scope === 'string';
}

export function DataScreen() {
  const destinations = useAppStore((s) => s.destinations);
  const replaceAll = useAppStore((s) => s.replaceAll);
  const resetToSeed = useAppStore((s) => s.resetToSeed);
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<string | null>(null);

  const stats = useMemo(() => {
    const visited = destinations.filter((d) => d.visited).length;
    return {
      total: destinations.length,
      visited,
      todo: destinations.length - visited,
      byCategory: CATEGORIES.map((c) => ({
        category: c,
        count: destinations.filter((d) => d.category === c).length,
      })),
    };
  }, [destinations]);

  const handleExport = (): void => {
    const stamp = new Date().toISOString().slice(0, 10);
    downloadJson(`mete-${stamp}.json`, destinations);
    setMessage('Backup scaricato.');
  };

  const handleImport = async (file: File): Promise<void> => {
    try {
      const parsed: unknown = JSON.parse(await file.text());
      if (!Array.isArray(parsed)) throw new Error('formato');

      const seen = new Set<string>();
      const items: Destination[] = [];
      for (const raw of parsed) {
        if (!isDestination(raw)) continue;
        const slug = toSlug(raw.name);
        if (seen.has(slug)) continue;
        seen.add(slug);
        items.push({ ...raw, slug, id: raw.id ?? slug, createdAt: raw.createdAt ?? Date.now() });
      }
      if (items.length === 0) throw new Error('vuoto');

      replaceAll(items);
      setMessage(`Importate ${items.length} mete.`);
    } catch {
      setMessage('File non valido: serve il JSON esportato da qui.');
    }
  };

  const card = 'rounded-2xl border border-line bg-surface p-4';

  return (
    <div className="mx-auto max-w-md px-4 pb-28">
      <header className="safe-top pb-4">
        <h1 className="font-display text-2xl font-medium uppercase tracking-wide">Dati</h1>
      </header>

      <div className={`${card} mb-4`}>
        <div className="mb-4 grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="font-display text-3xl">{stats.total}</p>
            <p className="text-xs uppercase tracking-wider text-muted">Totali</p>
          </div>
          <div>
            <p className="font-display text-3xl text-citta">{stats.visited}</p>
            <p className="text-xs uppercase tracking-wider text-muted">Fatte</p>
          </div>
          <div>
            <p className="font-display text-3xl">{stats.todo}</p>
            <p className="text-xs uppercase tracking-wider text-muted">Da fare</p>
          </div>
        </div>
        <ul className="space-y-1 border-t border-line pt-3 text-sm">
          {stats.byCategory.map((row) => (
            <li key={row.category} className="flex justify-between">
              <span className="text-muted">{CATEGORY_LABEL[row.category]}</span>
              <span className="font-semibold">{row.count}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={`${card} mb-4 space-y-2`}>
        <p className="text-xs font-bold uppercase tracking-wider text-muted">Backup</p>
        <p className="text-sm text-muted">
          I dati stanno solo su questo telefono. Esporta ogni tanto: e' l'unico modo per non
          perderli se svuoti i dati del browser.
        </p>
        <button
          type="button"
          onClick={handleExport}
          className="w-full rounded-xl bg-ink py-3.5 text-sm font-semibold text-amber"
        >
          Esporta JSON
        </button>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="w-full rounded-xl border border-line py-3.5 text-sm font-semibold"
        >
          Importa JSON
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void handleImport(file);
            e.target.value = '';
          }}
        />
      </div>

      <div className={card}>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">Ripristino</p>
        <button
          type="button"
          onClick={() => {
            if (window.confirm('Sostituisco tutte le mete con la lista iniziale?')) {
              resetToSeed();
              setMessage('Lista iniziale ripristinata.');
            }
          }}
          className="w-full rounded-xl border border-line py-3.5 text-sm font-semibold text-muted"
        >
          Ripristina lista iniziale
        </button>
      </div>

      {message && (
        <p className="mt-4 rounded-xl bg-amber/20 px-4 py-3 text-center text-sm font-semibold">
          {message}
        </p>
      )}
    </div>
  );
}
