import { LegacyShell } from "@/components/legacy-shell";
import { DefaultLeftPanel } from "@/components/left-panels";
import { LegacyContent } from "@/components/static-page";

export default function Page() {
  return (
    <LegacyShell leftPanel={<DefaultLeftPanel />}>
      <LegacyContent name="reset" />
    </LegacyShell>
  );
}
