import Link from "next/link";
import { notFound } from "next/navigation";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getPostsByAuthor } from "@/lib/feed";
import { getUserById } from "@/lib/users";
import type { FeedPost } from "@/lib/types";
import { TlbShell } from "@/components/tlb-shell";
import { TlbLoginPanel } from "@/components/tlb-login-panel";
import { TlbLeftNav } from "@/components/tlb-left-nav";
import { MessageComposer } from "@/components/message-composer";
import { ShowMore } from "@/components/show-more";
import { PostCard } from "@/components/post-card";
import { getPostingStatus } from "@/lib/daily-limit";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function ProfilePage({ params }: Props) {
  const session = await auth().catch(() => null);
  const logged = Boolean(session?.user?.id);
  const userId = session?.user?.id;
  if (!userId) redirect("/login");
  const { id } = await params;
  const user = await getUserById(id);
  if (!user) notFound();
  const isMe = session?.user?.id === id;

  let posts: FeedPost[] = [];
  let databaseError = false;
  try {
    posts = await getPostsByAuthor(id, session?.user?.id);
  } catch {
    databaseError = true;
  }

  const status = await getPostingStatus(userId).catch(() => "ok" as const);

  return (
    <TlbShell logged={true}>
      <div className="tlb-page">
        <div className="tlb-left">
          {logged ? <TlbLeftNav /> : <TlbLoginPanel />}
        </div>

        <div className="tlb-right">
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <img className="tlb-photo" src="/default.svg" alt={user.name} />
            <div style={{ flex: "1 1 200px", minWidth: 0, overflowWrap: "anywhere" }}>
              <h1>Profil de {user.name}</h1>
              {isMe && (
                <p><Link href="/edit_profile"><button className="tlb-btn" type="button">Modifier le profil</button></Link></p>
              )}
              <h2>Informations</h2>
              <div className="tlb-info">
                {user.screenname && <div><b>Username :</b> @{user.screenname}</div>}
                {user.home_town && <div><b>Ville :</b> {user.home_town}</div>}
                {user.school && <div><b>École :</b> {user.school}</div>}             
                {user.interests && <div><b>Centres d&apos;intérêt :</b> {user.interests}</div>}
              </div>
            </div>
          </div>
          <h2>Le mur</h2>
          {isMe && <MessageComposer canPost={status === "ok"} />}
          {!logged && (
            <p className="tlb-status"><Link href="/login">Connectez-vous</Link> pour publier, commenter ou aimer.</p>
          )}
          {logged && status !== "ok" && (
            <p className="tlb-status">
              {status === "daily-limit"
                ? "Vous avez déjà publié votre message ou commentaire du jour (réinitialisation à minuit UTC)."
                : "Vous avez atteint la limite de 140 publications et commentaires au total."}
            </p>
          )}
          {databaseError && <p className="tlb-status">Base de données indisponible pour le moment.</p>}
          {posts.length === 0 && !databaseError && <p className="tlb-status">Aucun message pour le moment.</p>}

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
