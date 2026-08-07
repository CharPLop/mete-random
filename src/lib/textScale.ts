import type { ThemeId } from '../types/theme';

/**
 * I nomi lunghi ("San Martino di Castrozza", "Costiera Amalfitana")
 * spaccano qualsiasi tipografia fissa: qui la scala scende a gradini
 * sulla lunghezza, tarata sui 440pt di viewport.
 */
type Ladder = ReadonlyArray<readonly [maxLen: number, size: number]>;

const LADDERS: Record<ThemeId, Ladder> = {
  tabellone: [
    [5, 62],
    [8, 50],
    [11, 41],
    [15, 33],
    [20, 27],
    [999, 22],
  ],
  biglietto: [
    [8, 90],
    [12, 74],
    [16, 60],
    [22, 48],
    [999, 40],
  ],
  colore: [
    [6, 102],
    [9, 84],
    [13, 66],
    [18, 52],
    [999, 42],
  ],
};

export function scaleFor(theme: ThemeId, text: string): number {
  const len = text.trim().length;
  for (const [maxLen, size] of LADDERS[theme]) {
    if (len <= maxLen) return size;
  }
  return LADDERS[theme][LADDERS[theme].length - 1][1];
}
