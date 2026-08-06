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
  ['Milano', 'citta', 'italia', 'Italia', true, 2],
  ['Verona', 'citta', 'italia', 'Italia', true, 2],
  ['Torino', 'citta', 'italia', 'Italia', true, 2],
  ['Venezia', 'citta', 'italia', 'Italia', true, 2],
  ['Roma', 'citta', 'italia', 'Italia', true, 2],
  ['Napoli', 'citta', 'italia', 'Italia', true, 2],
  ['Genova', 'citta', 'italia', 'Italia', true, 2],
  ['Livorno', 'citta', 'italia', 'Italia', true, 2],
  ['Firenze', 'citta', 'italia', 'Italia', true, 2],
  ['Assisi', 'citta', 'italia', 'Italia', true, 2],
  ['Ferrara', 'citta', 'italia', 'Italia', true, 2],
  ['Ravenna', 'citta', 'italia', 'Italia', true, 2],
  ['Agrigento', 'citta', 'italia', 'Italia', true, 2],
  ['Palermo', 'citta', 'italia', 'Italia', true, 2],
  ['Catania', 'citta', 'italia', 'Italia', true, 2],
  ['Taormina', 'citta', 'italia', 'Italia', true, 2],
  ['Messina', 'citta', 'italia', 'Italia', true, 2],

  // --- Citta europee gia visitate ---
  ['Parigi', 'citta', 'europa', 'Francia', true, 2],
  ['Londra', 'citta', 'europa', 'Regno Unito', true, 2],
  ['Madrid', 'citta', 'europa', 'Spagna', true, 2],
  ['Cannes', 'citta', 'europa', 'Francia', true, 2],
  ['Nizza', 'citta', 'europa', 'Francia', true, 2],
  ['Marsiglia', 'citta', 'europa', 'Francia', true, 2],
  ['Antibes', 'citta', 'europa', 'Francia', true, 2],
  ['Saint-Tropez', 'citta', 'europa', 'Francia', true, 2],
  ['Montecarlo', 'citta', 'europa', 'Monaco', true, 2],
  ['Zurigo', 'citta', 'europa', 'Svizzera', true, 2],
  ['Lucerna', 'citta', 'europa', 'Svizzera', true, 2],

  // --- Citta in bucket list ---
  ['Amsterdam', 'citta', 'europa', 'Paesi Bassi', false, 3],
  ['Rotterdam', 'citta', 'europa', 'Paesi Bassi', false, 3],
  ['Valencia', 'citta', 'europa', 'Spagna', false, 3],
  ['Barcellona', 'citta', 'europa', 'Spagna', false, 3],
  ['Berlino', 'citta', 'europa', 'Germania', false, 3],
  ['Vienna', 'citta', 'europa', 'Austria', false, 3],
  ['Budapest', 'citta', 'europa', 'Ungheria', false, 3],
  ['Bucarest', 'citta', 'europa', 'Romania', false, 3],
  ['Dublino', 'citta', 'europa', 'Irlanda', false, 3],
  ['Bruxelles', 'citta', 'europa', 'Belgio', false, 3],
  ['Anversa', 'citta', 'europa', 'Belgio', false, 3],
  ['Praga', 'citta', 'europa', 'Repubblica Ceca', false, 3],
  ['Edimburgo', 'citta', 'europa', 'Regno Unito', false, 3],
  ['Mosca', 'citta', 'europa', 'Russia', false, 3],
  ['San Pietroburgo', 'citta', 'europa', 'Russia', false, 3],
  ['Istanbul', 'citta', 'europa', 'Turchia', false, 3],
  ['Copenaghen', 'citta', 'europa', 'Danimarca', false, 3],
  ['New York', 'citta', 'mondo', 'Stati Uniti', false, 3],
  ['Nuova Delhi', 'citta', 'mondo', 'India', false, 3],
  ['Il Cairo', 'citta', 'mondo', 'Egitto', false, 3],
  ['Luxor', 'citta', 'mondo', 'Egitto', false, 3],
  ['Gerusalemme', 'citta', 'mondo', 'Israele', false, 3],
  ['Kyoto', 'citta', 'mondo', 'Giappone', false, 3],
  ['Marrakech', 'citta', 'mondo', 'Marocco', false, 3],
  ['Pechino', 'citta', 'mondo', 'Cina', false, 3],

  // --- Mare gia visitato ---
  ['Fuerteventura', 'mare', 'europa', 'Spagna', true, 2],
  ['Tenerife', 'mare', 'europa', 'Spagna', true, 2],
  ['Formentera', 'mare', 'europa', 'Spagna', true, 2],
  ['Ibiza', 'mare', 'europa', 'Spagna', true, 2],

  // --- Mare in bucket list ---
  ['Sardegna', 'mare', 'italia', 'Italia', false, 3],
  ['Puglia', 'mare', 'italia', 'Italia', false, 3],
  ['Sicilia', 'mare', 'italia', 'Italia', false, 3],
  ['Cipro', 'mare', 'europa', 'Cipro', false, 3],
  ['Grecia', 'mare', 'europa', 'Grecia', false, 3],
  ['Marsa Alam', 'mare', 'mondo', 'Egitto', false, 3],
  ['Marsa Matruh', 'mare', 'mondo', 'Egitto', false, 3],
  ['Maldive', 'mare', 'mondo', 'Maldive', false, 3],
  ['Madagascar', 'mare', 'mondo', 'Madagascar', false, 3],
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
  ['Lubiana', 'citta', 'europa', 'Slovenia', false, 1],
  ['Bratislava', 'citta', 'europa', 'Slovacchia', false, 1],
  ['Tallinn', 'citta', 'europa', 'Estonia', false, 1],
  ['Riga', 'citta', 'europa', 'Lettonia', false, 1],
  ['Vilnius', 'citta', 'europa', 'Lituania', false, 1],
  ['Reykjavik', 'citta', 'europa', 'Islanda', false, 1],
  ['Sofia', 'citta', 'europa', 'Bulgaria', false, 1],
  ['Belgrado', 'citta', 'europa', 'Serbia', false, 1],
  ['Sarajevo', 'citta', 'europa', 'Bosnia ed Erzegovina', false, 1],
  ['Tirana', 'citta', 'europa', 'Albania', false, 1],
  ['La Valletta', 'citta', 'europa', 'Malta', false, 1],
  ['Lussemburgo', 'citta', 'europa', 'Lussemburgo', false, 1],
  ['Porto', 'citta', 'europa', 'Portogallo', false, 1],

  // --- Citta italiane aggiunte ---
  ['Bologna', 'citta', 'italia', 'Italia', false, 1],
  ['Bari', 'citta', 'italia', 'Italia', false, 1],
  ['Lecce', 'citta', 'italia', 'Italia', false, 1],
  ['Matera', 'citta', 'italia', 'Italia', false, 1],
  ['Trieste', 'citta', 'italia', 'Italia', false, 1],
  ['Siena', 'citta', 'italia', 'Italia', false, 1],
  ['Perugia', 'citta', 'italia', 'Italia', false, 1],
  ['Urbino', 'citta', 'italia', 'Italia', false, 1],
  ['Bergamo', 'citta', 'italia', 'Italia', false, 1],
  ['Mantova', 'citta', 'italia', 'Italia', false, 1],
  ['Padova', 'citta', 'italia', 'Italia', false, 1],
  ['Lucca', 'citta', 'italia', 'Italia', false, 1],
  ['Siracusa', 'citta', 'italia', 'Italia', false, 1],
  ['Cagliari', 'citta', 'italia', 'Italia', false, 1],
  ['Trento', 'citta', 'italia', 'Italia', false, 1],
  ['Bolzano', 'citta', 'italia', 'Italia', false, 1],

  // --- Montagna aggiunta ---
  ["Cortina d'Ampezzo", 'montagna', 'italia', 'Italia', false, 1],
  ['Madonna di Campiglio', 'montagna', 'italia', 'Italia', false, 1],
  ['Val Gardena', 'montagna', 'italia', 'Italia', false, 1],
  ['Alpe di Siusi', 'montagna', 'italia', 'Italia', false, 1],
  ['Val di Fassa', 'montagna', 'italia', 'Italia', false, 1],
  ['San Martino di Castrozza', 'montagna', 'italia', 'Italia', false, 1],
  ['Bormio', 'montagna', 'italia', 'Italia', false, 1],
  ['Courmayeur', 'montagna', 'italia', 'Italia', false, 1],
  ['Cervinia', 'montagna', 'italia', 'Italia', false, 1],
  ['Aosta', 'montagna', 'italia', 'Italia', false, 1],
  ['Sestriere', 'montagna', 'italia', 'Italia', false, 1],
  ['Zermatt', 'montagna', 'europa', 'Svizzera', false, 1],
  ['Grindelwald', 'montagna', 'europa', 'Svizzera', false, 1],
  ['Interlaken', 'montagna', 'europa', 'Svizzera', false, 1],
  ['Chamonix', 'montagna', 'europa', 'Francia', false, 1],
  ['Innsbruck', 'montagna', 'europa', 'Austria', false, 1],
  ['Hallstatt', 'montagna', 'europa', 'Austria', false, 1],
  ['Tromso', 'montagna', 'europa', 'Norvegia', false, 1],

  // --- Mare aggiunto ---
  ['Costiera Amalfitana', 'mare', 'italia', 'Italia', false, 1],
  ['Cinque Terre', 'mare', 'italia', 'Italia', false, 1],
  ["Isola d'Elba", 'mare', 'italia', 'Italia', false, 1],
  ['Gargano', 'mare', 'italia', 'Italia', false, 1],
  ['Salento', 'mare', 'italia', 'Italia', false, 1],
  ['Isole Eolie', 'mare', 'italia', 'Italia', false, 1],
  ['Pantelleria', 'mare', 'italia', 'Italia', false, 1],
  ['Ponza', 'mare', 'italia', 'Italia', false, 1],
  ['Capri', 'mare', 'italia', 'Italia', false, 1],
  ['Ischia', 'mare', 'italia', 'Italia', false, 1],
  ['Tropea', 'mare', 'italia', 'Italia', false, 1],
  ['Maratea', 'mare', 'italia', 'Italia', false, 1],
  ['Creta', 'mare', 'europa', 'Grecia', false, 1],
  ['Santorini', 'mare', 'europa', 'Grecia', false, 1],
  ['Corfu', 'mare', 'europa', 'Grecia', false, 1],
  ['Mykonos', 'mare', 'europa', 'Grecia', false, 1],
  ['Maiorca', 'mare', 'europa', 'Spagna', false, 1],
  ['Costa Brava', 'mare', 'europa', 'Spagna', false, 1],
  ['Algarve', 'mare', 'europa', 'Portogallo', false, 1],
  ['Dubrovnik', 'mare', 'europa', 'Croazia', false, 1],
  ['Hvar', 'mare', 'europa', 'Croazia', false, 1],
  ['Ksamil', 'mare', 'europa', 'Albania', false, 1],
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
