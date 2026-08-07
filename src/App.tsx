import { useEffect, useState } from 'react';
import { DataScreen } from './screens/DataScreen';
import { ExtractScreen } from './screens/ExtractScreen';
import { ListScreen } from './screens/ListScreen';
import { applyTheme } from './lib/theme';
import { useAppStore } from './store/useAppStore';
import type { Screen } from './screens/extract/types';

export default function App() {
  const [screen, setScreen] = useState<Screen>('estrai');
  const hydrated = useAppStore((s) => s.hydrated);
  const theme = useAppStore((s) => s.theme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  if (!hydrated) {
    return (
      <div className="flex h-full items-center justify-center bg-bg">
        <p className="font-display text-sm uppercase tracking-[0.4em] text-accent">Mete</p>
      </div>
    );
  }

  if (screen === 'mete') return <ListScreen onBack={() => setScreen('estrai')} />;
  if (screen === 'dati') return <DataScreen onBack={() => setScreen('estrai')} />;
  return <ExtractScreen onNavigate={setScreen} />;
}
