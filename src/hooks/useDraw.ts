import { useCallback, useEffect, useRef, useState } from 'react';
import { prefersReducedMotion, vibrate } from '../lib/pick';
import { useAppStore } from '../store/useAppStore';

interface DrawController {
  spinning: boolean;
  /** cambia a ogni estrazione: serve a rimontare le animazioni */
  spinKey: number;
  run: (ids?: string[]) => void;
}

/**
 * Il risultato viene calcolato DOPO l'animazione, non prima:
 * altrimenti il nome esiste gia mentre le palette girano.
 */
export function useDraw(spinMs: number): DrawController {
  const draw = useAppStore((s) => s.draw);
  const [spinning, setSpinning] = useState<boolean>(false);
  const [spinKey, setSpinKey] = useState<number>(0);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  const run = useCallback(
    (ids?: string[]): void => {
      if (spinning) return;

      if (prefersReducedMotion()) {
        if (draw(ids)) vibrate(10);
        setSpinKey((k) => k + 1);
        return;
      }

      setSpinning(true);
      timer.current = window.setTimeout(() => {
        const winner = draw(ids);
        setSpinning(false);
        setSpinKey((k) => k + 1);
        if (winner) vibrate([8, 40, 8]);
      }, spinMs);
    },
    [draw, spinMs, spinning],
  );

  return { spinning, spinKey, run };
}
