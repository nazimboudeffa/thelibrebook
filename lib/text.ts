import { MAX_TEXT_LENGTH } from "@/lib/constants";

export function charCount(text: string) {
  return [...new Intl.Segmenter("fr", { granularity: "grapheme" }).segment(text)].length;
}

/** Texte seul : espaces normalisés, pas de HTML interprété, limite en graphèmes. */
export function validateText(input: unknown): string {
  const raw = typeof input === "string" ? input : "";
  const text = raw.replace(/\s+/g, " ").trim();
  const count = charCount(text);

  if (!text) throw new Error("Le message est vide.");
  if (count > MAX_TEXT_LENGTH) {
    throw new Error(`Le message dépasse ${MAX_TEXT_LENGTH} caractères.`);
  }

  return text;
}
