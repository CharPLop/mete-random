import type { ReactNode } from 'react';
import { useEffect } from 'react';

interface SheetProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
}

export function Sheet({ open, title, onClose, children, footer }: SheetProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end">
      <button
        type="button"
        aria-label="Chiudi"
        onClick={onClose}
        className="absolute inset-0 bg-ink/50"
      />
      <div className="sheet-enter relative flex max-h-[88vh] flex-col rounded-t-3xl bg-paper">
        <header className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-display text-xl font-medium uppercase tracking-wide">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-surface px-3 py-1.5 text-sm font-semibold text-muted"
          >
            Chiudi
          </button>
        </header>
        <div className="no-scrollbar flex-1 overflow-y-auto overscroll-contain px-5 py-4">
          {children}
        </div>
        {footer && <div className="safe-bottom border-t border-line px-5 pt-3">{footer}</div>}
      </div>
    </div>
  );
}
