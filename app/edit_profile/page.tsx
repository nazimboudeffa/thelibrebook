import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { updateProfileAction } from "@/actions/profile";
import { TlbShell } from "@/components/tlb-shell";
import { getUserById } from "@/lib/users";
import { TlbLeftNav } from "@/components/tlb-left-nav";
import { TlbLoginPanel } from "@/components/tlb-login-panel";

export const dynamic = "force-dynamic";

export default async function EditProfilePage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const session = await auth().catch(() => null);
  const logged = Boolean(session?.user?.id);
  if (!logged) {
    return (
      <TlbShell logged={false}>
        <div className="tlb-page">
          <div className="tlb-left"><TlbLoginPanel /></div>
          <div className="tlb-right">
            <h1>Modifier le profil</h1>
            <p className="tlb-status">Connecte-toi pour modifier ton profil.</p>
          </div>
        </div>
      </TlbShell>
    );
  }
  const user = await getUserById(session!.user!.id!);

  return (
    <TlbShell logged>
      <div className="tlb-page">
        <div className="tlb-left">
          <TlbLeftNav />
        </div>
        <div className="tlb-right">
          <h1>Modifier le profil{session?.user?.email ? ` : ${session.user.email}` : ""}</h1>
          <p className="tlb-quota">C&apos;est le profil de cette adresse email, visible seulement par toi ici.</p>
          <form className="tlb-status-box" action={updateProfileAction}>
            {error === "handle" && <p>Username invalide : 2 à 20 caractères, lettres minuscules, chiffres et underscore.</p>}
            {error === "reserved" && <p>Ce nom d&apos;utilisateur est réservé, choisissez-en un autre.</p>}
            {error === "taken" && <p>Ce username est déjà pris.</p>}
            <div>Username (@) :</div>
            <input name="handle" defaultValue={user?.screenname ?? ""} placeholder="user_xxxxxx" style={{ width: "70%" }} />
            <div className="tlb-quota">2 à 20 caractères, minuscules, chiffres et underscore. Unique et non réservé.</div>
            <div style={{ marginTop: 8 }}>Nom :</div>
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
