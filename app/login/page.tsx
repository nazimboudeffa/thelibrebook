import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { TlbShell } from "@/components/tlb-shell";
import { TlbLoginPanel } from "@/components/tlb-login-panel";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ sent?: string; error?: string }> };

export default async function LoginPage({ searchParams }: Props) {
  const { sent, error } = await searchParams;
  const session = await auth().catch(() => null);
  const logged = Boolean(session?.user?.id);
  if (logged) redirect("/");

  return (
    <TlbShell logged={false}>
      <main className="tlb-page tlb-login-page">
        <div className="tlb-login-content">
          <TlbLoginPanel sent={sent} error={error} />
        </div>
      </main>
    </TlbShell>
  );
}
