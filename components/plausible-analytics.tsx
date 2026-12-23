const DEFAULT_SCRIPT_PATH = "/js/script.js";

function getScriptUrl(link: string): URL | null {
  let url: URL;
  try {
    url = new URL(link);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  if (!url.pathname || url.pathname === "/") url.pathname = DEFAULT_SCRIPT_PATH;
  return url;
}

function getTrackedDomain(): string | undefined {
  // DOMAIN est déjà la variable du compose Dokploy pour le routage et les labels
  // Traefik : le suivi Plausible suit automatiquement le même domaine.
  // En développement local, AUTH_URL sert de repli si DOMAIN n'est pas définie.
  const raw = process.env.DOMAIN?.trim() || process.env.AUTH_URL?.trim();
  if (!raw) return undefined;

  let host = raw;
  if (raw.includes("://")) {
    try {
      host = new URL(raw).hostname;
    } catch {
      return undefined;
    }
  }
  return host.split(/[/:]/)[0].replace(/^www\./i, "") || undefined;
}

/**
 * Injecte le script Plausible uniquement si PLAUSIBLE_LINK est renseigné.
 *
 * PLAUSIBLE_LINK attend l'URL du script (cloud Plausible ou instance auto-hébergée),
 * par exemple https://plausible.io/js/script.js ou https://stats.exemple.fr
 * (le chemin /js/script.js est ajouté si absent). Les options Plausible
 * (?outbound-links, &file-downloads, ...) sont conservées telles quelles.
 *
 * La variable est lue au rendu serveur, pas au build : Dokploy peut donc la
 * fournir à l'exécution via docker-compose sans reconstruire l'image.
 */
export function PlausibleAnalytics() {
  const link = process.env.PLAUSIBLE_LINK?.trim();
  if (!link) return null;

  const scriptUrl = getScriptUrl(link);
  if (!scriptUrl) return null;

  return <script defer data-domain={getTrackedDomain()} src={scriptUrl.toString()} />;
}
