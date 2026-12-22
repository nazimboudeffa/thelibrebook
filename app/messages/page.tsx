import Link from "next/link";
import { auth } from "@/auth";
import { TlbShell } from "@/components/tlb-shell";
import { MessageComposer } from "@/components/message-composer";
import { PostCard } from "@/components/post-card";
import { ShowMore } from "@/components/show-more";
import { getFeed } from "@/lib/feed";
import { getPostingStatus } from "@/lib/daily-limit";
import type { FeedPost } from "@/lib/types";
import { TlbLeftNav } from "@/components/tlb-left-nav";
import { TlbLoginPanel } from "@/components/tlb-login-panel";

export const dynamic = "force-dynamic";

export default async function MessagesPage() {
  const session = await auth().catch(() => null);
  const userId = session?.user?.id;
  const logged = Boolean(userId);

  let posts: FeedPost[] = [];
  let databaseError = false;
  try {
    posts = await getFeed(userId);
  } catch {
    databaseError = true;
  }
  const status = await getPostingStatus(userId).catch(() => "ok" as const);

  return (
    <TlbShell logged={logged}>
      <div className="tlb-page">
        <div className="tlb-left">
          {logged ? <TlbLeftNav /> : <TlbLoginPanel />}
        </div>
        <div className="tlb-right">
          <h1>Le fil</h1>
          <p className="tlb-status">L&apos;algorithme est ouvert.</p>

          <MessageComposer canPost={logged && status === "ok"} />
          {status !== "ok" && logged && (
            <p>
              {status === "daily-limit"
                ? "Vous avez déjà publié votre message ou commentaire du jour (réinitialisation à minuit UTC)."
                : "Vous avez atteint la limite de 140 publications et commentaires au total."}
            </p>
          )}
          {!logged && <p><Link href="/login">Se connecter</Link> pour publier ton statut du jour.</p>}
          <h2>Le mur</h2>
          {databaseError && <p>Base de données indisponible pour le moment.</p>}
          {posts.length === 0 && !databaseError && <p>Aucun message pour le moment.</p>}

          <ShowMore>
            {posts.map((post) => (
              <PostCard key={post.id} post={post} currentUserId={userId} canComment={logged && status === "ok"} />
            ))}
          </ShowMore>
        </div>
      </div>
    </TlbShell>
  );
}
