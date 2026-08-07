import { useMemo, useRef, useState } from 'react';
import { downloadJson } from '../lib/storage';
import { ScreenHeader } from '../components/ScreenHeader';
import { THEMES, THEME_IDS } from '../types/theme';
import { useAppStore } from '../store/useAppStore';
import { toSlug } from '../lib/slug';
import { CATEGORIES, CATEGORY_LABEL } from '../types/destination';
import type { Destination } from '../types/destination';

function isDestination(value: unknown): value is Destination {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  return typeof v.name === 'string' && typeof v.category === 'string' && typeof v.scope === 'string';
}

interface DataScreenProps {
  onBack: () => void;
}

export function DataScreen({ onBack }: DataScreenProps) {
  const destinations = useAppStore((s) => s.destinations);
  const replaceAll = useAppStore((s) => s.replaceAll);
  const resetToSeed = useAppStore((s) => s.resetToSeed);
  const theme = useAppStore((s) => s.theme);
  const setTheme = useAppStore((s) => s.setTheme);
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
    <div className="safe-bottom mx-auto max-w-md px-4 pb-10">
      <header className="safe-top pb-4">
        <ScreenHeader title="Dati" onBack={onBack} />
      </header>

      <div className={`${card} mb-4`}>
        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-muted">Aspetto</p>
        <div className="space-y-2">
          {THEME_IDS.map((id) => {
            const t = THEMES[id];
            const active = theme === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setTheme(id)}
                className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left ${
                  active ? 'border-accent bg-accent/10' : 'border-line'
                }`}
              >
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                  style={{ background: t.swatch[0] }}
                >
                  <span
                    className="h-4 w-4 rounded-full"
                    style={{ background: t.swatch[1], boxShadow: `0 0 0 2px ${t.swatch[2]}` }}
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold text-fg">{t.name}</span>
                  <span className="block truncate text-xs text-muted">{t.tagline}</span>
                </span>
                {active && (
                  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className={`${card} mb-4`}>
        <div className="mb-4 grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="font-display text-3xl text-fg">{stats.total}</p>
            <p className="text-xs uppercase tracking-wider text-muted">Totali</p>
          </div>
          <div>
            <p className="font-display text-3xl text-accent">{stats.visited}</p>
            <p className="text-xs uppercase tracking-wider text-muted">Fatte</p>
          </div>
          <div>
            <p className="font-display text-3xl text-fg">{stats.todo}</p>
            <p className="text-xs uppercase tracking-wider text-muted">Da fare</p>
          </div>
        </div>
        <ul className="space-y-1 border-t border-line pt-3 text-sm">
          {stats.byCategory.map((row) => (
            <li key={row.category} className="flex justify-between">
              <span className="text-muted">{CATEGORY_LABEL[row.category]}</span>
              <span className="font-semibold text-fg">{row.count}</span>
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
          className="w-full rounded-xl bg-accent py-3.5 text-sm font-semibold text-accent-fg"
        >
          Esporta JSON
        </button>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="w-full rounded-xl border border-line py-3.5 text-sm font-semibold text-fg"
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
        <p className="mt-4 rounded-xl bg-accent/20 px-4 py-3 text-center text-sm font-semibold text-fg">
          {message}
        </p>
      )}
    </div>
  );
}
