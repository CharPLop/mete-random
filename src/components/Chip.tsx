interface ChipProps {
  label: string;
  active: boolean;
  onClick: () => void;
  count?: number;
}

export function Chip({ label, active, onClick, count }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors ${
        active
          ? 'border-accent bg-accent text-accent-fg'
          : 'border-line bg-surface text-muted'
      }`}
    >
      {label}
      {count !== undefined && <span className="ml-1.5 opacity-60">{count}</span>}
    </button>
  );
}
