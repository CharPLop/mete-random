import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../lib/pick';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const TICK_MS = 45;

interface FlapCharProps {
  target: string;
  delay: number;
  spinKey: number;
}

function FlapChar({ target, delay, spinKey }: FlapCharProps) {
  const [char, setChar] = useState<string>(target);
  const [settling, setSettling] = useState<boolean>(false);

  useEffect(() => {
    if (target === ' ') {
      setChar(' ');
      return;
    }
    if (prefersReducedMotion() || delay === 0) {
      setChar(target);
      return;
    }

    let timer = 0;
    const start = performance.now();
    setSettling(true);

    const tick = (): void => {
      if (performance.now() - start >= delay) {
        setChar(target);
        setSettling(false);
        return;
      }
      setChar(GLYPHS[Math.floor(Math.random() * GLYPHS.length)]);
      timer = window.setTimeout(tick, TICK_MS);
    };

    timer = window.setTimeout(tick, TICK_MS);
    return () => {
      window.clearTimeout(timer);
      setSettling(false);
    };
  }, [target, delay, spinKey]);

  if (target === ' ') return <span className="flap flap--space">&nbsp;</span>;

  return <span className={settling ? 'flap flap--settling' : 'flap'}>{char}</span>;
}

interface SplitFlapBoardProps {
  text: string;
  spinKey: number;
  animate: boolean;
}

/**
 * Tabellone a palette tipo aeroporto: ogni lettera si ferma con
 * un ritardo crescente, da sinistra a destra.
 */
export function SplitFlapBoard({ text, spinKey, animate }: SplitFlapBoardProps) {
  const chars = text.toUpperCase().split('');
  const size = chars.length > 16 ? 'text-3xl' : chars.length > 11 ? 'text-4xl' : 'text-5xl';

  return (
    <div
      className={`font-display font-medium tracking-tight ${size} flex flex-wrap justify-center`}
      aria-label={text}
      role="img"
    >
      {chars.map((c, i) => (
        <FlapChar
          key={`${spinKey}-${i}`}
          target={c}
          delay={animate ? 260 + i * 75 : 0}
          spinKey={spinKey}
        />
      ))}
    </div>
  );
}
