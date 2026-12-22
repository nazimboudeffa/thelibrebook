import Link from "next/link";
import { auth } from "@/auth";
import { TlbShell } from "@/components/tlb-shell";
import { MessageComposer } from "@/components/message-composer";
import { PostCard } from "@/components/post-card";
import { ShowMore } from "@/components/show-more";
import { getFeed } from "@/lib/feed";
import { getPostingStatus } from "@/lib/daily-limit";
import type { FeedPost } from "@/lib/types";
import { TlbLoginPanel } from "@/components/tlb-login-panel";
import { TlbLeftNav } from "@/components/tlb-left-nav";

export const dynamic = "force-dynamic";

export default async function Page() {
  const session = await auth().catch(() => null);
  const logged = Boolean(session?.user?.id);
  const userId = session?.user?.id;

  if (!logged) {
    return (
      <TlbShell logged={false}>
        <div className="tlb-page">
          <div className="tlb-left">
            <TlbLoginPanel />
          </div>

          <div className="tlb-right">
            <h1>the libre book</h1>
            <p className="tlb-status">
              Un petit réseau social inspiré des débuts du web, simple et calme.
            </p>
            <p className="tlb-status">
              Ici, on publie peu : un message court par jour. Le fil ne garde que les 140
              derniers messages, puis les plus anciens disparaissent. Pas d&apos;algorithme
              opaque, pas de course à l&apos;attention — juste des nouvelles de personnes réelles.
            </p>
            <h2>Comment ça marche</h2>
            <div className="tlb-info">
              <div>1. Connecte-toi avec un lien magique reçu par email (pas de mot de passe).</div>
              <div>2. Écris un message de 140 caractères maximum.</div>
              <div>3. Suis jusqu&apos;à 7 profils pour garder un fil humain.</div>
            </div>
            <h2>Le projet</h2>
            <div className="tlb-info">
              <div><b>Règle</b> 140 caractères</div>
              <div><b>Rythme</b> 1 message / jour</div>
              <div><b>Réseau</b> 7 profils suivis</div>
              <div><b>Mémoire</b> 140 messages max</div>
            </div>
          </div>
        </div>
      </TlbShell>
    );
  }

  let posts: FeedPost[] = [];
  let databaseError = false;
  try {
    posts = await getFeed(userId);
  } catch {
    databaseError = true;
  }
  const status = await getPostingStatus(userId).catch(() => "ok" as const);

  return (
    <TlbShell logged={true}>
      <div className="tlb-page">
        <div className="tlb-left">
          <TlbLeftNav />
        </div>

        <div className="tlb-right">
          <h1>Le fil</h1>
          <p className="tlb-status">Les dernières nouvelles du réseau.</p>

          <MessageComposer canPost={status === "ok"} />
          {status !== "ok" && (
            <p className="tlb-status">
              {status === "daily-limit"
                ? "Vous avez déjà publié votre message ou commentaire du jour (réinitialisation à minuit UTC)."
                : "Vous avez atteint la limite de 140 publications et commentaires au total."}
            </p>
          )}
          <h2>Le mur</h2>
          {databaseError && <p className="tlb-status">Base de données indisponible pour le moment.</p>}
          {posts.length === 0 && !databaseError && <p className="tlb-status">Aucun message pour le moment.</p>}

          <ShowMore>
            {posts.map((post) => (
              <PostCard key={post.id} post={post} currentUserId={userId} canComment={status === "ok"} />
            ))}
          </ShowMore>
        </div>
      </div>
    </TlbShell>
  );
}
