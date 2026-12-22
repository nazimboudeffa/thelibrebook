import Link from "next/link";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { createPostAction } from "@/actions/social";
import { getPostsByAuthor } from "@/lib/feed";
import { getUserById } from "@/lib/users";
import type { FeedPost } from "@/lib/types";
import { TlbShell } from "@/components/tlb-shell";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function ProfilePage({ params }: Props) {
  const session = await auth().catch(() => null);
  const logged = Boolean(session?.user?.id);
  const { id } = await params;
  const user = await getUserById(id);
  if (!user) notFound();
  const isMe = session?.user?.id === id;

  let posts: FeedPost[] = [];
  try {
    posts = await getPostsByAuthor(id, session?.user?.id);
  } catch {
    posts = [];
  }
  const firstName = user.name.split(" ")[0];

  return (
    <TlbShell logged={logged}>
    <div className="tlb-page">
        <div className="tlb-left">
          <div className="tlb-nav">
            <h2>Navigation</h2>
            <div><Link href="/profile">Mon profil</Link></div>
            <div><Link href="/friends">Mes amis</Link></div>
            <div><Link href="/messages">Mes messages</Link></div>
          </div>
        </div>

        <div className="tlb-right">
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <img className="tlb-photo" src="/default.svg" alt={user.name} />
            <div>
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
          {posts[0] && <p className="tlb-status">{firstName} est {posts[0].content}</p>}

          {isMe && (
            <form className="tlb-status-box" action={createPostAction}>
              <b>{firstName} est</b>{" "}
              <input name="content" maxLength={140} placeholder="… (140 caractères maximum)" required />{" "}
              <button className="tlb-btn" type="submit">Partager</button>
              <div className="tlb-quota">
                1 message par jour · prochain message demain à minuit UTC · {posts.length}/140 messages présents
              </div>
            </form>
          )}

          <h2>Le mur</h2>
          {posts.length === 0 && <p>Aucun message pour le moment.</p>}
          {posts.map((post) => (
            <div className="tlb-wall-post" key={post.id}>
              <img className="tlb-ava" src="/default.svg" alt="" />
              <div>
                <span className="tlb-who">{post.author.name}</span> est…
                <div>{post.content}</div>
                <div className="tlb-when">{new Date(post.createdAt).toLocaleString("fr-FR")}</div>
                <div className="tlb-acts">
                  J&apos;aime{post.likesCount > 0 ? ` (${post.likesCount})` : ""} · Commenter
                  {!isMe && <> · <Link href="/poke">Poke</Link></>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </TlbShell>
  );
}
