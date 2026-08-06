/**
 * Normalizza un nome per la deduplica: minuscole, senza accenti,
 * senza punteggiatura, spazi collassati.
 *   "Cortina d'Ampezzo" -> "cortina-d-ampezzo"
 *   "  CITTA' del Capo " -> "citta-del-capo"
 */
export function toSlug(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Ripulisce il nome mostrato a schermo senza alterarne la grafia. */
export function cleanName(value: string): string {
  return value.trim().replace(/\s+/g, ' ');
}
