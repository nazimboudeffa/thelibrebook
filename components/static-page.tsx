import { legacyContent } from "@/lib/legacy-content";
import { DefaultLeftPanel, LoggedLeftPanel } from "@/components/left-panels";
import { LegacyShell } from "@/components/legacy-shell";

/**
 * Affiche une page textuelle d'origine (about, faq, terms, ...) telle quelle,
 * dans l'habillage React. Le HTML est figé : il vient du clone statique de 2005.
 */
export function LegacyContent({ name }: { name: string }) {
  return <div dangerouslySetInnerHTML={{ __html: legacyContent[name] ?? legacyContent.privacy }} />;
}

export function StaticPage({ name, logged = false }: { name: string; logged?: boolean }) {
  return (
    <LegacyShell
      logged={logged}
      leftPanel={logged ? <LoggedLeftPanel /> : <DefaultLeftPanel />}
    >
      <LegacyContent name={name} />
    </LegacyShell>
  );
}
