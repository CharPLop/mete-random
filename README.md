# Mete

Web app mobile (PWA) che estrae a caso la prossima meta di viaggio da un database personale.

Stack: React 18 + TypeScript + Vite 6 + Tailwind 4 + zustand + idb-keyval.
Nessun backend: i dati vivono in IndexedDB sul telefono, l'app funziona offline.

## Avvio

```bash
npm install
npm run dev -- --host    # apri l'URL di rete dal telefono, stessa wifi
```

Build e anteprima:

```bash
npm run build
npm run preview -- --host
```

## Struttura

```
src/
  types/destination.ts      modello dati, etichette, costanti
  lib/slug.ts               normalizzazione nomi -> chiave di deduplica
  lib/pick.ts               filtri, estrazione pesata, anti-ripetizione
  lib/storage.ts            adapter IndexedDB per zustand + export JSON
  data/seed.ts              ~145 mete iniziali
  store/useAppStore.ts      stato globale + persistenza
  components/
    SplitFlapBoard.tsx      tabellone a palette (animazione estrazione)
    Sheet.tsx               bottom sheet riusabile
    DestinationForm.tsx     aggiunta/modifica meta con controllo duplicati
    SelectionSheet.tsx      selezione manuale per l'estrazione personalizzata
    Chip.tsx, BottomNav.tsx
  screens/
    ExtractScreen.tsx       home: tabellone, filtri, estrai
    ListScreen.tsx          elenco, ricerca, CRUD
    DataScreen.tsx          statistiche, export/import, ripristino
```

## Modello dati

Due assi indipendenti invece di tre liste separate:

- `category`: citta | mare | montagna
- `scope`: italia | europa | mondo

piu `visited` (booleano) e `priority` (1-3, pesa l'estrazione).
La deduplica avviene sullo `slug` (nome normalizzato senza accenti ne punteggiatura).

## Primo commit

```bash
git init
git switch -c main
git add .gitignore index.html package.json package-lock.json tsconfig.json tsconfig.app.json tsconfig.node.json vite.config.ts README.md src public
git commit -m "feat: estrattore random mete di viaggio (PWA offline)"
git remote add origin https://github.com/charplop/mete-random.git
git push -u origin main
```

## Deploy su Vercel

Framework preset: Vite. Build command `npm run build`, output `dist`.
Dopo il deploy, dal telefono: Safari/Chrome -> Condividi -> Aggiungi a schermata Home.
