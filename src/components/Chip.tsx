interface ChipProps {
  label: string;
  active: boolean;
  onClick: () => void;
  count?: number;
  tone?: 'light' | 'dark';
}

export function Chip({ label, active, onClick, count, tone = 'light' }: ChipProps) {
  const base =
    'shrink-0 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors border';
  const styles = active
    ? tone === 'dark'
      ? 'bg-amber text-ink border-amber'
      : 'bg-ink text-white border-ink'
    : tone === 'dark'
      ? 'bg-white/5 text-white/70 border-white/15'
      : 'bg-surface text-muted border-line';

  return (
    <button type="button" onClick={onClick} className={`${base} ${styles}`} aria-pressed={active}>
      {label}
      {count !== undefined && <span className="ml-1.5 opacity-60">{count}</span>}
    </button>
  );
}
