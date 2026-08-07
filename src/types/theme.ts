export type ThemeId = 'tabellone' | 'biglietto' | 'colore';

export interface ThemeMeta {
  id: ThemeId;
  name: string;
  tagline: string;
  /** querystring per Google Fonts, senza il prefisso */
  fonts: string;
  /** colore della barra di stato iOS a riposo */
  themeColor: string;
  /** durata dell'animazione di estrazione, in ms */
  spinMs: number;
  /** anteprima per il selettore: [sfondo, accento, testo] */
  swatch: [string, string, string];
}

export const THEMES: Record<ThemeId, ThemeMeta> = {
  tabellone: {
    id: 'tabellone',
    name: 'Tabellone',
    tagline: 'Aeroporto di notte, palette che girano',
    fonts: 'family=Oswald:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500;600',
    themeColor: '#0E1922',
    spinMs: 800,
    swatch: ['#0E1922', '#F2B138', '#E8F0F5'],
  },
  biglietto: {
    id: 'biglietto',
    name: 'Biglietto',
    tagline: 'Carta, inchiostro e timbro',
    fonts: 'family=Instrument+Serif:ital@0;1&family=Archivo:wght@400;500;600;700',
    themeColor: '#F3EEE4',
    spinMs: 620,
    swatch: ['#F3EEE4', '#B23A22', '#17130F'],
  },
  colore: {
    id: 'colore',
    name: 'Colpo di colore',
    tagline: 'Lo schermo intero diventa il risultato',
    fonts: 'family=Anton&family=Space+Grotesk:wght@400;500;700',
    themeColor: '#0A0A0A',
    spinMs: 620,
    swatch: ['#0A0A0A', '#FF4A1C', '#F2F2F2'],
  },
};

export const THEME_IDS: readonly ThemeId[] = ['tabellone', 'biglietto', 'colore'] as const;

export const DEFAULT_THEME: ThemeId = 'colore';
