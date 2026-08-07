interface ScreenHeaderProps {
  title: string;
  onBack: () => void;
  action?: { label: string; onClick: () => void };
}

export function ScreenHeader({ title, onBack, action }: ScreenHeaderProps) {
  return (
    <div className="mb-3 flex items-center gap-3">
      <button
        type="button"
        onClick={onBack}
        aria-label="Indietro"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface text-fg"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <h1 className="font-display text-2xl uppercase tracking-wide text-fg">{title}</h1>
      {action && (
        <button
          type="button"
          onClick={action.onClick}
          className="ml-auto rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-fg"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
