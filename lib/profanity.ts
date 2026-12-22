import leoProfanity from "leo-profanity";
import frenchBadwordsList from "french-badwords-list";

// Filtre de mots interdits appliqué à la publication, côté serveur :
// les mots sont remplacés par des étoiles de même longueur, comme à
// l'époque, avant l'enregistrement en base. Anglais intégré à
// leo-profanity, français ajouté via french-badwords-list (MIT).
// L'arabe viendra plus tard avec une liste dédiée.
let initialized = false;

function ensureInitialized() {
  if (initialized) return;
  leoProfanity.add(frenchBadwordsList.array);
  initialized = true;
}

export function cleanProfanity(text: string): string {
  ensureInitialized();
  return leoProfanity.clean(text);
}
