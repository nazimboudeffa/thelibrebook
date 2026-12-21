import { legacyContent } from "@/lib/legacy-content";
import { TlbShell } from "@/components/tlb-shell";

/** Page annexe pleine largeur, sans colonne de gauche ni login. */
export function LegacyContent({ name }: { name: string }) {
  return <div dangerouslySetInnerHTML={{ __html: legacyContent[name] ?? legacyContent.privacy }} />;
}

export function StaticPage({ name, logged = false }: { name: string; logged?: boolean }) {
  return (
    <TlbShell logged={logged}>
      <div style={{ padding: "12px 16px" }}>
        <LegacyContent name={name} />
      </div>
    </TlbShell>
  );
}
