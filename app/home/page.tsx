import { LegacyShell } from "@/components/legacy-shell";
import { LoggedLeftPanel } from "@/components/left-panels";
import { LegacyContent } from "@/components/static-page";

export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <LegacyShell logged leftPanel={<LoggedLeftPanel />}>
      <LegacyContent name="home" />
    </LegacyShell>
  );
}
