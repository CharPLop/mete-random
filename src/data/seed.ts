import type { Category, Destination, Priority, Scope } from '../types/destination';
import { toSlug } from '../lib/slug';

type SeedRow = [
  name: string,
  category: Category,
  scope: Scope,
  country: string,
  visited: boolean,
  priority: Priority,
];

/**
 * Priorita:
 *  3 = bucket list dichiarata
 *  2 = gia visitata (resta nel DB, di default esclusa dall'estrazione)
 *  1 = suggerimento aggiunto per riempire le categorie
 */
const ROWS: SeedRow[] = [
  // --- Citta italiane gia visitate ---
  ['Milano', 'citta', 'italia', 'Italia', false, 2],
  ['Verona', 'citta', 'italia', 'Italia', true, 2],
  ['Torino', 'citta', 'italia', 'Italia', false, 2],
  ['Venezia', 'citta', 'italia', 'Italia', false, 2],
  ['Roma', 'citta', 'italia', 'Italia', false, 2],
  ['Napoli', 'citta', 'italia', 'Italia', false, 2],
  ['Firenze', 'citta', 'italia', 'Italia', false, 2],
  ['Palermo', 'citta', 'italia', 'Italia', false, 2],

  // --- Citta europee gia visitate ---
  ['Madrid', 'citta', 'europa', 'Spagna', true, 2],

  // --- Citta in bucket list ---
  ['Amsterdam', 'citta', 'europa', 'Paesi Bassi', false, 3],
  ['Parigi', 'citta', 'europa', 'Francia', false, 2],
  ['Londra', 'citta', 'europa', 'Regno Unito', false, 2],
  ['Rotterdam', 'citta', 'europa', 'Paesi Bassi', false, 3],
  ['Valencia', 'citta', 'europa', 'Spagna', false, 3],
  ['Barcellona', 'citta', 'europa', 'Spagna', false, 3],
  ['Berlino', 'citta', 'europa', 'Germania', false, 3],
  ['Vienna', 'citta', 'europa', 'Austria', false, 3],
  ['Praga', 'citta', 'europa', 'Repubblica Ceca', false, 3],
  ['Mosca', 'citta', 'europa', 'Russia', false, 3],
  ['San Pietroburgo', 'citta', 'europa', 'Russia', false, 3],
  ['Istanbul', 'citta', 'europa', 'Turchia', false, 3],
  ['New York', 'citta', 'mondo', 'Stati Uniti', false, 3],
  ['Nuova Delhi', 'citta', 'mondo', 'India', false, 3],
  ['Il Cairo', 'citta', 'mondo', 'Egitto', false, 3],
  ['Luxor', 'citta', 'mondo', 'Egitto', false, 3],
  ['Marrakech', 'citta', 'mondo', 'Marocco', false, 3],
  ['Pechino', 'citta', 'mondo', 'Cina', false, 3],


  // --- Mare in bucket list ---
  ['Fuerteventura', 'mare', 'europa', 'Spagna', false, 2],
  ['Tenerife', 'mare', 'europa', 'Spagna', false, 2],
  ['Formentera', 'mare', 'europa', 'Spagna', false, 2],
  ['Ibiza', 'mare', 'europa', 'Spagna', false, 2],
  ['Sardegna', 'mare', 'italia', 'Italia', false, 3],
  ['Puglia', 'mare', 'italia', 'Italia', false, 3],
  ['Sicilia', 'mare', 'italia', 'Italia', false, 3],
  ['Cipro', 'mare', 'europa', 'Cipro', false, 3],
  ['Grecia', 'mare', 'europa', 'Grecia', false, 3],
  ['Marsa Alam', 'mare', 'mondo', 'Egitto', false, 3],
  ['Marsa Matruh', 'mare', 'mondo', 'Egitto', false, 3],
  ['Maldive', 'mare', 'mondo', 'Maldive', false, 3],
  ['Polinesia', 'mare', 'mondo', 'Polinesia Francese', false, 3],
  ['Thailandia', 'mare', 'mondo', 'Thailandia', false, 3],
  ['Australia', 'mare', 'mondo', 'Australia', false, 3],
  ['Indonesia', 'mare', 'mondo', 'Indonesia', false, 3],
  ['Messico', 'mare', 'mondo', 'Messico', false, 3],
  ['Kenya', 'mare', 'mondo', 'Kenya', false, 3],
  ['Zanzibar', 'mare', 'mondo', 'Tanzania', false, 3],

  // --- Montagna gia visitata ---
  ['Livigno', 'montagna', 'italia', 'Italia', true, 2],

  // --- Capitali europee aggiunte ---
  ['Lisbona', 'citta', 'europa', 'Portogallo', false, 1],
  ['Atene', 'citta', 'europa', 'Grecia', false, 1],
  ['Stoccolma', 'citta', 'europa', 'Svezia', false, 1],
  ['Oslo', 'citta', 'europa', 'Norvegia', false, 1],
  ['Helsinki', 'citta', 'europa', 'Finlandia', false, 1],
  ['Varsavia', 'citta', 'europa', 'Polonia', false, 1],
  ['Zagabria', 'citta', 'europa', 'Croazia', false, 1],
  ['Porto', 'citta', 'europa', 'Portogallo', false, 1],

  // --- Citta italiane aggiunte ---
  ['Bologna', 'citta', 'italia', 'Italia', false, 1],
  ['Bergamo', 'citta', 'italia', 'Italia', true, 1],

  // --- Montagna aggiunta ---
  ["Cortina d'Ampezzo", 'montagna', 'italia', 'Italia', false, 1],
  ['Madonna di Campiglio', 'montagna', 'italia', 'Italia', false, 1],
  ['Alpe di Siusi', 'montagna', 'italia', 'Italia', false, 1],
  ['Val di Fassa', 'montagna', 'italia', 'Italia', false, 1],
  ['Courmayeur', 'montagna', 'italia', 'Italia', false, 1],
  ['Cervinia', 'montagna', 'italia', 'Italia', false, 1],
  ['Chamonix', 'montagna', 'europa', 'Francia', false, 1],
  ['Innsbruck', 'montagna', 'europa', 'Austria', false, 1],

  // --- Mare aggiunto ---
  ['Costiera Amalfitana', 'mare', 'italia', 'Italia', false, 1],
  ['Cinque Terre', 'mare', 'italia', 'Italia', false, 1],
  ["Isola d'Elba", 'mare', 'italia', 'Italia', false, 1],
  ['Salento', 'mare', 'italia', 'Italia', false, 1],
  ['Pantelleria', 'mare', 'italia', 'Italia', false, 1],
  ['Ponza', 'mare', 'italia', 'Italia', false, 1],
  ['Capri', 'mare', 'italia', 'Italia', false, 1],
  ['Ischia', 'mare', 'italia', 'Italia', false, 1],
  ['Tropea', 'mare', 'italia', 'Italia', false, 1],
  ['Maratea', 'mare', 'italia', 'Italia', false, 1],
  ['Malta', 'mare', 'europa', 'Malta', false, 1],
];

export function buildSeed(): Destination[] {
  const now = Date.now();
  const seen = new Set<string>();
  const out: Destination[] = [];

  ROWS.forEach((row, index) => {
    const [name, category, scope, country, visited, priority] = row;
    const slug = toSlug(name);
    if (seen.has(slug)) return;
    seen.add(slug);
    out.push({
      id: slug,
      name,
      slug,
      category,
      scope,
      country,
      visited,
      priority,
      createdAt: now + index,
    });
  });

  return out;
}
