import { LegacyPanel, LegacyShell } from "@/components/legacy-shell";
import { LoggedLeftPanel } from "@/components/left-panels";

export default function PokePage() {
  return (
    <LegacyShell logged leftPanel={<LoggedLeftPanel />}>
      <LegacyPanel title="Poke">
        <p className="medium">This is just a simulation of Thelibrebook in 2005</p>
      </LegacyPanel>
    </LegacyShell>
  );
}
