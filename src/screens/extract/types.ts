export type Screen = 'estrai' | 'mete' | 'dati';

export interface ExtractScreenProps {
  onNavigate: (screen: Screen) => void;
}
