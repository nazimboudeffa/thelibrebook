import Link from "next/link";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { TlbShell } from "@/components/tlb-shell";
import { searchUsers } from "@/lib/search";
import { TlbLoginPanel } from "@/components/tlb-login-panel";
import { TlbLeftNav } from "@/components/tlb-left-nav";

export const dynamic = "force-dynamic";

export default async function FriendsPage() {
  const session = await auth().catch(() => null);
    const userId = session?.user?.id;
    if (!userId) redirect("/login");
  const logged = Boolean(session?.user?.id);
  const members = await searchUsers("").catch(() => []);

  return (
    <TlbShell logged={true}>
      <div className="tlb-page">
        <div className="tlb-left">
          {logged ? <TlbLeftNav /> : <TlbLoginPanel />}
        </div>

        <div className="tlb-right">
          <h1>Amis</h1>
          <p className="tlb-status">Les membres du réseau. Clique sur un nom pour voir son profil et son mur.</p>

          <h2>Membres ({members.length})</h2>
          {members.length === 0 && <p>Aucun membre pour le moment.</p>}
          <div className="tlb-friends">
            {members.map((member) => (
              <div className="tlb-friend" key={member.id}>
                <img className="tlb-ava" src="/default.svg" alt="" />
                <Link href={`/profile/${member.id}`}>{member.name}</Link>
                {member.school && <div className="tlb-when">{member.school}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </TlbShell>
  );
}
