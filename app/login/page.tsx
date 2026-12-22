import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { sendMagicLinkAction } from "@/actions/auth";
import { TlbShell } from "@/components/tlb-shell";
import { MAX_USERS } from "@/lib/constants";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ sent?: string; error?: string }> };

export default async function LoginPage({ searchParams }: Props) {
  const { sent, error } = await searchParams;
  const session = await auth().catch(() => null);
  if (session?.user?.id) redirect("/profile");

  return (
    <TlbShell logged={false}>
      <div className="tlb-page">
        <div className="tlb-left">
          <h2>Navigation</h2>
          <div className="tlb-info">
            <div><Link href="/">Accueil</Link></div>
            <div><Link href="/messages">Le fil</Link></div>
            <div><Link href="/friends">Les amis</Link></div>
          </div>
          <h2>Le fil oublie</h2>
          <div className="tlb-info">
            <div>140 caractères, 1 message par jour, 140 messages présents maximum.</div>
          </div>
        </div>

        <div className="tlb-right">
          <h1>Connexion</h1>
          <p className="tlb-status">
            Pas de mot de passe : saisis ton email, on t&apos;envoie un lien magique,
            et tu arrives directement sur ton profil.
          </p>

          <form className="tlb-status-box" action={sendMagicLinkAction}>
            <div>Email :</div>
            <input type="email" name="email" placeholder="vous@exemple.com" required style={{ width: "70%" }} />{" "}
            <button className="tlb-btn" type="submit">Recevoir le lien</button>
            <div className="tlb-quota">
              En continuant, tu acceptes les <Link href="/terms">conditions</Link> et la{" "}
              <Link href="/policy">politique de confidentialité</Link>.
            </div>
          </form>

          {sent && <p className="tlb-status">Lien magique envoyé. Vérifie ta boîte mail, et les spams.</p>}
          {error === "max_users" && (
            <p className="tlb-status">
              Les inscriptions sont temporairement fermées : le nombre maximum de comptes ({MAX_USERS}) a été atteint.
            </p>
          )}
          {error && error !== "max_users" && (
            <p className="tlb-status">Impossible d&apos;envoyer le lien. Vérifie l&apos;email.</p>
          )}
        </div>
      </div>
    </TlbShell>
  );
}
