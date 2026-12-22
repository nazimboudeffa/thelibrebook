import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { TlbShell } from "@/components/tlb-shell";
import { MessageComposer } from "@/components/message-composer";
import { PostCard } from "@/components/post-card";
import { ShowMore } from "@/components/show-more";
import { getFeed } from "@/lib/feed";
import { getPostingStatus } from "@/lib/daily-limit";
import type { FeedPost } from "@/lib/types";
import { TlbLeftNav } from "@/components/tlb-left-nav";

export const dynamic = "force-dynamic";

export default async function Page() {
  const session = await auth().catch(() => null);
  const userId = session?.user?.id;
  if (!userId) redirect("/login");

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
