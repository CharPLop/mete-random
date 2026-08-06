import type { Destination, Filters } from '../types/destination';

/** Applica i filtri di categoria / ambito / gia visitate. */
export function filterPool(items: Destination[], filters: Filters): Destination[] {
  return items.filter((d) => {
    if (filters.category !== 'tutte' && d.category !== filters.category) return false;
    if (filters.scope !== 'ovunque' && d.scope !== filters.scope) return false;
    if (filters.excludeVisited && d.visited) return false;
    return true;
  });
}

/**
 * Estrazione pesata sulla priorita, con anti-ripetizione:
 * le ultime estratte vengono escluse, ma se il pool "fresco" si svuota
 * si riparte da quello completo (niente vicoli ciechi).
 */
export function pickWeighted(pool: Destination[], recentIds: string[]): Destination | null {
  if (pool.length === 0) return null;

  const fresh = pool.filter((d) => !recentIds.includes(d.id));
  const base = fresh.length > 0 ? fresh : pool;

  const total = base.reduce((sum, d) => sum + d.priority, 0);
  let ticket = Math.random() * total;

  for (const item of base) {
    ticket -= item.priority;
    if (ticket <= 0) return item;
  }
  return base[base.length - 1];
}

/** Quante estrazioni ricordare per evitare i doppioni ravvicinati. */
export const RECENT_MEMORY = 6;

export function pushRecent(recentIds: string[], id: string): string[] {
  return [id, ...recentIds.filter((x) => x !== id)].slice(0, RECENT_MEMORY);
}

export function mapsUrl(name: string, country: string): string {
  const query = encodeURIComponent(`${name} ${country}`.trim());
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export function vibrate(pattern: number | number[]): void {
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
    navigator.vibrate(pattern);
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
