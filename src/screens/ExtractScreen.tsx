import { BigliettoExtract } from './extract/BigliettoExtract';
import { ColoreExtract } from './extract/ColoreExtract';
import { TabelloneExtract } from './extract/TabelloneExtract';
import { useAppStore } from '../store/useAppStore';
import type { ExtractScreenProps } from './extract/types';

/** Il tema decide quale delle tre schermate montare. */
export function ExtractScreen({ onNavigate }: ExtractScreenProps) {
  const theme = useAppStore((s) => s.theme);

  if (theme === 'biglietto') return <BigliettoExtract onNavigate={onNavigate} />;
  if (theme === 'tabellone') return <TabelloneExtract onNavigate={onNavigate} />;
  return <ColoreExtract onNavigate={onNavigate} />;
}
