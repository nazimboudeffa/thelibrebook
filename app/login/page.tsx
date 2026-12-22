import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { TlbShell } from "@/components/tlb-shell";
import { TlbLeftNav } from "@/components/tlb-left-nav";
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
      <div className="tlb-page">
        <div className="tlb-left">
          <TlbLoginPanel sent={sent} error={error} />
        </div>

        <div className="tlb-right">
          <h1>Se connecter</h1>
          <p className="tlb-status">
            Entre ton adresse email et clique sur le lien reçu pour accéder à ton compte.
          </p>
          <h2>Le fil oublie</h2>
          <div className="tlb-info">
            <div>140 caractères, 1 message par jour, 140 messages présents maximum.</div>
          </div>
        </div>
      </div>
    </TlbShell>
  );
}
