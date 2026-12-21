import Link from "next/link";
import { auth } from "@/auth";
import { TlbShell } from "@/components/tlb-shell";
import { MessageComposer } from "@/components/message-composer";
import { PostCard } from "@/components/post-card";
import { ShowMore } from "@/components/show-more";
import { getFeed } from "@/lib/feed";
import { getPostingStatus } from "@/lib/daily-limit";
import type { FeedPost } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function MessagesPage() {
  const session = await auth().catch(() => null);
  const userId = session?.user?.id;

  let posts: FeedPost[] = [];
  let databaseError = false;
  try {
    posts = await getFeed(userId);
  } catch {
    databaseError = true;
  }
  const status = await getPostingStatus(userId).catch(() => "ok" as const);

  return (
    <TlbShell logged={Boolean(userId)}>
      <div className="tlb-page">
        <div className="tlb-left">
          <h2>Navigation</h2>
          <div className="tlb-info">
            <div><Link href="/">Accueil</Link></div>
            <div><Link href="/profile">Mon profil</Link></div>
            <div><Link href="/friends">Mes amis</Link></div>
          </div>
          <h2>Le fil oublie</h2>
          <div className="tlb-info">
            <div>140 caractères, 1 message par jour, 140 messages présents maximum.</div>
          </div>
        </div>

        <div className="tlb-right">
          <h1>Le fil</h1>
          <p className="tlb-status">Les statuts de tout le monde, du plus récent au plus ancien. Sans algorithme.</p>

          <MessageComposer canPost={Boolean(userId) && status === "ok"} />
          {status !== "ok" && userId && (
            <p>
              {status === "daily-limit"
                ? "Vous avez déjà publié votre message du jour (réinitialisation à minuit UTC)."
                : "Vous avez atteint la limite totale de 140 messages."}
            </p>
          )}
          {!userId && <p><Link href="/login">Se connecter</Link> pour publier ton statut du jour.</p>}
          {databaseError && <p>Base de données indisponible pour le moment.</p>}
          {posts.length === 0 && !databaseError && <p>Aucun message pour le moment.</p>}

          <ShowMore>
            {posts.map((post) => (
              <PostCard key={post.id} post={post} currentUserId={userId} />
            ))}
          </ShowMore>
        </div>
      </div>
    </TlbShell>
  );
}
