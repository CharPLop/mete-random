import { THEMES } from '../types/theme';
import type { ThemeId } from '../types/theme';
import type { Category } from '../types/destination';

const FONT_LINK_ID = 'theme-fonts';

/**
 * Carica solo i font del tema attivo: caricarli tutti e sei
 * triplicherebbe il peso dell'app per niente.
 */
export function loadThemeFonts(theme: ThemeId): void {
  const href = `https://fonts.googleapis.com/css2?${THEMES[theme].fonts}&display=swap`;
  let link = document.getElementById(FONT_LINK_ID) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.id = FONT_LINK_ID;
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }
  if (link.href !== href) link.href = href;
}

export function applyTheme(theme: ThemeId): void {
  document.documentElement.setAttribute('data-theme', theme);
  loadThemeFonts(theme);
  setStatusBarColor(THEMES[theme].themeColor);
}

/** Tinge la barra di stato iOS: nel tema "colore" segue la categoria estratta. */
export function setStatusBarColor(color: string): void {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', color);
}

export const COLORE_BG: Record<Category, string> = {
  citta: '#FF4A1C',
  mare: '#14B8D4',
  montagna: '#C3F53C',
};
