import Link from "next/link";
import { auth } from "@/auth";
import { sendMagicLinkAction } from "@/actions/auth";
import { TlbShell } from "@/components/tlb-shell";
import { getFeed } from "@/lib/feed";
import type { FeedPost } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function Page() {
  const session = await auth().catch(() => null);
  const logged = Boolean(session?.user?.id);

  let posts: FeedPost[] = [];
  try {
    posts = await getFeed(session?.user?.id);
  } catch {
    posts = [];
  }

  return (
    <TlbShell logged={logged}>
      <div className="tlb-page">
        <div className="tlb-left">
          {logged ? (
            <>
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
            </>
          ) : (
            <>
              <h2>Connexion</h2>
              <form className="tlb-status-box" action={sendMagicLinkAction}>
                <div>Email :</div>
                <input type="email" name="email" required style={{ width: "92%" }} />
                <div className="tlb-quota">Lien magique par email, sans mot de passe.</div>
                <button className="tlb-btn" type="submit">Se connecter</button>
              </form>
            </>
          )}
          <h2>Le fil oublie</h2>
          <div className="tlb-info">
            <div>140 messages présents maximum. Les plus anciens s&apos;effacent.</div>
          </div>
        </div>

        <div className="tlb-right">
          <h1>Bienvenue sur the libre book</h1>
          <p className="tlb-status">
            Le réseau social façon 2005, avec les règles de Social140 : 140 caractères,
            1 message par jour, 7 profils suivis, et un fil qui oublie.
          </p>

          <h2>Le fil</h2>
          {posts.length === 0 && <p>Aucun message pour le moment.</p>}
          {posts.slice(0, 7).map((post) => (
            <div className="tlb-wall-post" key={post.id}>
              <div className="tlb-ava">{post.author.name.charAt(0).toUpperCase()}</div>
              <div>
                <span className="tlb-who">{post.author.name}</span> est…
                <div>{post.content}</div>
                <div className="tlb-when">{new Date(post.createdAt).toLocaleString("fr-FR")}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </TlbShell>
  );
}
