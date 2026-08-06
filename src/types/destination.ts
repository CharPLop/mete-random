export type Category = 'citta' | 'mare' | 'montagna';
export type Scope = 'italia' | 'europa' | 'mondo';
export type Priority = 1 | 2 | 3;

export interface Destination {
  id: string;
  name: string;
  /** nome normalizzato: e' la chiave di deduplica */
  slug: string;
  category: Category;
  scope: Scope;
  country: string;
  visited: boolean;
  priority: Priority;
  note?: string;
  createdAt: number;
}

export type DestinationInput = Omit<Destination, 'id' | 'slug' | 'createdAt'>;

export type CategoryFilter = Category | 'tutte';
export type ScopeFilter = Scope | 'ovunque';

export interface Filters {
  category: CategoryFilter;
  scope: ScopeFilter;
  excludeVisited: boolean;
}

export const CATEGORIES: readonly Category[] = ['citta', 'mare', 'montagna'] as const;
export const SCOPES: readonly Scope[] = ['italia', 'europa', 'mondo'] as const;

export const CATEGORY_LABEL: Record<Category, string> = {
  citta: 'Citta',
  mare: 'Mare',
  montagna: 'Montagna',
};

export const SCOPE_LABEL: Record<Scope, string> = {
  italia: 'Italia',
  europa: 'Europa',
  mondo: 'Mondo',
};

export const PRIORITY_LABEL: Record<Priority, string> = {
  1: 'Bassa',
  2: 'Normale',
  3: 'Ci tengo',
};

/** classe Tailwind per il colore della categoria */
export const CATEGORY_COLOR: Record<Category, string> = {
  citta: 'bg-citta',
  mare: 'bg-mare',
  montagna: 'bg-montagna',
};
