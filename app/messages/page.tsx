import { auth } from "@/auth";
import { LegacyPanel, LegacyShell } from "@/components/legacy-shell";
import { LoggedLeftPanel } from "@/components/left-panels";
import { MessageComposer } from "@/components/message-composer";
import { PostCard } from "@/components/post-card";
import { ShowMore } from "@/components/show-more";
import { getFeed } from "@/lib/feed";
import { getPostingStatus } from "@/lib/daily-limit";
import type { FeedPost } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function MessagesPage() {
  const session = await auth();
  const userId = session?.user?.id;

  let posts: FeedPost[] = [];
  let databaseError = false;
  try {
    posts = await getFeed(userId);
  } catch {
    databaseError = true;
  }

  const status = await getPostingStatus(userId);

  return (
    <LegacyShell logged leftPanel={<LoggedLeftPanel />}>
      <LegacyPanel title="Read Messages">
        <p className="medium">
          Mur public — même logique que Social140 : 140 caractères, 1 message par jour,
          140 messages au total, les plus anciens sont oubliés.
        </p>
        <MessageComposer canPost={Boolean(userId) && status === "ok"} />
        {status !== "ok" && userId && (
          <p className="medium">
            {status === "daily-limit"
              ? "Vous avez déjà publié votre message du jour (réinitialisation à minuit UTC)."
              : "Vous avez atteint la limite totale de 140 messages."}
          </p>
        )}
        {databaseError && (
          <p className="medium">
            MongoDB n&apos;est pas disponible. Démarrez-le puis lancez <code>npm run seed</code>.
          </p>
        )}
        {posts.length === 0 && !databaseError && (
          <p className="medium">Aucun message pour le moment.</p>
        )}
        <ShowMore>
          {posts.map((post) => (
            <PostCard key={post.id} post={post} currentUserId={userId} />
          ))}
        </ShowMore>
      </LegacyPanel>
    </LegacyShell>
  );
}
