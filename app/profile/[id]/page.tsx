import Link from "next/link";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { createPostAction } from "@/actions/social";
import { logoutAction } from "@/actions/auth";
import { getPostsByAuthor } from "@/lib/feed";
import { getUserById } from "@/lib/users";
import type { FeedPost } from "@/lib/types";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function ProfilePage({ params }: Props) {
  const { id } = await params;
  const user = await getUserById(id);
  if (!user) notFound();

  const session = await auth();
  const isMe = session?.user?.id === id;

  let posts: FeedPost[] = [];
  try {
    posts = await getPostsByAuthor(id, session?.user?.id);
  } catch {
    posts = [];
  }
  const firstName = user.name.split(" ")[0];

  return (
    <div className="tlb">
      <div className="tlb-bar">
        <div className="tlb-bar-in">
          <span className="tlb-logo">the libre book</span>
          <nav>
            <Link href="/">Accueil</Link>
            <Link href="/profile">Profil</Link>
            <Link href="/friends">Amis</Link>
            <Link href="/messages">Messages</Link>
            {session?.user?.id && (
              <form action={logoutAction} style={{ display: "inline" }}>
                <button type="submit" className="tlb-logout">Se déconnecter</button>
              </form>
            )}
          </nav>
        </div>
      </div>

      <div className="tlb-page">
        <div className="tlb-left">
          <div className="tlb-photo">{firstName.charAt(0).toUpperCase()}</div>
          <h2>Informations</h2>
          <div className="tlb-info">
            {user.home_town && <div><b>Ville :</b> {user.home_town}</div>}
            {user.school && <div><b>École :</b> {user.school}</div>}
            {user.screenname && <div><b>Username :</b> @{user.screenname}</div>}
            {user.interests && <div><b>Centres d&apos;intérêt :</b> {user.interests}</div>}
            {user.member_since && <div><b>Membre :</b> depuis {user.member_since}</div>}
          </div>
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
        </div>

        <div className="tlb-right">
          <h1>{user.name}</h1>
          {isMe && (
            <p><Link href="/edit_profile"><button className="tlb-btn" type="button">Modifier le profil</button></Link></p>
          )}
          {user.screenname && <p className="tlb-status">@{user.screenname}</p>}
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
              <div className="tlb-ava">{post.author.name.charAt(0).toUpperCase()}</div>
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

      <div className="tlb-foot">
        <span>the libre book © 2026 · une expérience personnelle de codewithadu.de</span>
        <span>
          <Link href="/about">À propos</Link> · <Link href="/terms">Conditions</Link> ·{" "}
          <Link href="/policy">Confidentialité</Link>
        </span>
      </div>
    </div>
  );
}
