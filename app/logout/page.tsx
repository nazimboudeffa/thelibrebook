import { LegacyPanel, LegacyShell } from "@/components/legacy-shell";
import { LogoutClient } from "@/components/logout-client";

export default function LogoutPage() {
  return (
    <LegacyShell>
      <LegacyPanel title="Logout">
        <LogoutClient />
      </LegacyPanel>
    </LegacyShell>
  );
}
