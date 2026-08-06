export type Tab = 'estrai' | 'mete' | 'dati';

interface BottomNavProps {
  tab: Tab;
  onChange: (tab: Tab) => void;
}

const ITEMS: ReadonlyArray<{ id: Tab; label: string; icon: string }> = [
  { id: 'estrai', label: 'Estrai', icon: 'M12 3v18M5 10l7-7 7 7' },
  { id: 'mete', label: 'Mete', icon: 'M4 6h16M4 12h16M4 18h16' },
  { id: 'dati', label: 'Dati', icon: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 8v4l3 2' },
];

export function BottomNav({ tab, onChange }: BottomNavProps) {
  return (
    <nav className="safe-bottom fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 backdrop-blur">
      <div className="mx-auto flex max-w-md">
        {ITEMS.map((item) => {
          const active = item.id === tab;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              className={`flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-semibold uppercase tracking-wide ${
                active ? 'text-ink' : 'text-muted'
              }`}
              aria-current={active ? 'page' : undefined}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={active ? 2.2 : 1.7}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={item.icon} />
              </svg>
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
