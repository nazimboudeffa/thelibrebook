import Link from "next/link";
import { auth } from "@/auth";
import { TlbShell } from "@/components/tlb-shell";
import { searchUsers } from "@/lib/search";

export const dynamic = "force-dynamic";

export default async function FriendsPage() {
  const session = await auth().catch(() => null);
  const members = await searchUsers("").catch(() => []);

  return (
    <TlbShell logged={Boolean(session?.user?.id)}>
      <div className="tlb-page">
        <div className="tlb-left">
          <h2>Navigation</h2>
          <div className="tlb-info">
            <div><Link href="/">Accueil</Link></div>
            <div><Link href="/profile">Mon profil</Link></div>
            <div><Link href="/messages">Le fil</Link></div>
          </div>
          <h2>Abonnements</h2>
          <div className="tlb-info">
            <div>7 profils suivis maximum, comme sur Social140.</div>
          </div>
        </div>

        <div className="tlb-right">
          <h1>Amis</h1>
          <p className="tlb-status">Les membres du réseau. Clique sur un nom pour voir son profil et son mur.</p>

          <h2>Membres ({members.length})</h2>
          {members.length === 0 && <p>Aucun membre pour le moment.</p>}
          <div className="tlb-friends">
            {members.map((member) => (
              <div className="tlb-friend" key={member.id}>
                <div className="tlb-ava">{member.name.charAt(0).toUpperCase()}</div>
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
