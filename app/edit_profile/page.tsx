import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { updateProfileAction } from "@/actions/profile";
import { TlbShell } from "@/components/tlb-shell";
import { getUserById } from "@/lib/users";

export const dynamic = "force-dynamic";

export default async function EditProfilePage() {
  const session = await auth().catch(() => null);
  if (!session?.user?.id) redirect("/login");
  const user = await getUserById(session.user.id);

  return (
    <TlbShell logged>
      <div className="tlb-page">
        <div className="tlb-left">
          <h2>Navigation</h2>
          <div className="tlb-info">
            <div><Link href="/">Accueil</Link></div>
            <div><Link href="/profile">Mon profil</Link></div>
            <div><Link href="/messages">Le fil</Link></div>
          </div>
        </div>
        <div className="tlb-right">
          <h1>Modifier le profil</h1>
          <form className="tlb-status-box" action={updateProfileAction}>
            <div>Nom :</div>
            <input name="name" defaultValue={user?.name ?? ""} required style={{ width: "70%" }} />
            <div style={{ marginTop: 8 }}>Ville :</div>
            <input name="home_town" defaultValue={user?.home_town ?? ""} style={{ width: "70%" }} />
            <div style={{ marginTop: 8 }}>École :</div>
            <input name="school" defaultValue={user?.school ?? ""} style={{ width: "70%" }} />
            <div style={{ marginTop: 8 }}>Centres d&apos;intérêt (140 caractères) :</div>
            <input name="interests" defaultValue={user?.interests ?? ""} maxLength={140} style={{ width: "70%" }} />
            <div style={{ marginTop: 10 }}>
              <button className="tlb-btn" type="submit">Enregistrer</button>
            </div>
          </form>
        </div>
      </div>
    </TlbShell>
  );
}
