import { useState } from 'react';
import { BottomNav } from './components/BottomNav';
import type { Tab } from './components/BottomNav';
import { DataScreen } from './screens/DataScreen';
import { ExtractScreen } from './screens/ExtractScreen';
import { ListScreen } from './screens/ListScreen';
import { useAppStore } from './store/useAppStore';

export default function App() {
  const [tab, setTab] = useState<Tab>('estrai');
  const hydrated = useAppStore((s) => s.hydrated);

  if (!hydrated) {
    return (
      <div className="flex h-full items-center justify-center bg-ink">
        <p className="font-display text-sm uppercase tracking-[0.4em] text-amber/70">Mete</p>
      </div>
    );
  }

  return (
    <div className="min-h-full">
      {tab === 'estrai' && <ExtractScreen />}
      {tab === 'mete' && <ListScreen />}
      {tab === 'dati' && <DataScreen />}
      <BottomNav tab={tab} onChange={setTab} />
    </div>
  );
}
