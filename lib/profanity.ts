import leoProfanity from "leo-profanity";
import { profanities as profanitiesFr } from "profanities/fr";
import { profanities as profanitiesArLatn } from "profanities/ar-latn";

// Filtre de mots interdits appliqué à la publication, côté serveur :
// les mots sont remplacés par des étoiles de même longueur, comme à
// l'époque, avant l'enregistrement en base. Anglais intégré à
// leo-profanity ; français et arabe (translittération latine) ajoutés
// via le package profanities (MIT).
let initialized = false;

function ensureInitialized() {
  if (initialized) return;
  leoProfanity.add(profanitiesFr);
  leoProfanity.add(profanitiesArLatn);
  initialized = true;
}

export function cleanProfanity(text: string): string {
  ensureInitialized();
  return leoProfanity.clean(text);
}
