"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import {
  createCommentAction,
  deleteCommentAction,
  deletePostAction,
  toggleLikeAction,
} from "@/actions/social";
import { MAX_TEXT_LENGTH } from "@/lib/constants";
import { charCount } from "@/lib/text";
import type { FeedPost } from "@/lib/types";

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("fr-FR");
}

export function PostCard({
  post,
  currentUserId,
  canComment,
}: {
  post: FeedPost;
  currentUserId?: string;
  canComment: boolean;
}) {
  const [comment, setComment] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const run = (action: () => Promise<void>) => {
    setError(null);
    startTransition(async () => {
      try {
        await action();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Une erreur est survenue.");
      }
    });
  };

  const isMine = Boolean(currentUserId && post.author.id === currentUserId);
  const count = charCount(comment);

  return (
    <article className="tlb-wall-post">
      <img className="tlb-ava" src="/default.svg" alt="" />
      <div className="tlb-post-body">
        <div>
          {post.author.id ? (
            <Link className="tlb-who" href={`/profile/${post.author.id}`}>{post.author.name}</Link>
          ) : (
            <span className="tlb-who">{post.author.name}</span>
          )}{" "}
          <span className="tlb-when">{formatDate(post.createdAt)}</span>
        </div>
        <p className="tlb-post-content">{post.content}</p>
        <div className="tlb-acts tlb-post-actions">
          <form
            action={(formData) => {
              formData.set("postId", post.id);
              run(() => toggleLikeAction(formData));
            }}
          >
            <button type="submit" className="tlb-action" disabled={isPending || !currentUserId} aria-pressed={post.likedByMe}>
              {post.likedByMe ? "Je n’aime plus" : "J’aime"} ({post.likesCount})
            </button>
          </form>
          {isMine && (
            <form
              action={(formData) => {
                formData.set("postId", post.id);
                if (window.confirm("Supprimer ce message ?")) run(() => deletePostAction(formData));
              }}
            >
              <button type="submit" className="tlb-action" disabled={isPending}>Supprimer</button>
            </form>
          )}
        </div>
        {post.comments.length > 0 && (
          <div className="tlb-comments">
            {post.comments.map((item) => (
              <div className="tlb-comment" key={item.id}>
                {item.author.id ? (
                  <Link className="tlb-who" href={`/profile/${item.author.id}`}>{item.author.name}</Link>
                ) : (
                  <span className="tlb-who">{item.author.name}</span>
                )}{" "}
                <span className="tlb-when">{formatDate(item.createdAt)}</span>
                <div className="tlb-post-content">{item.content}</div>
                {currentUserId === item.author.id && (
                  <form
                    action={(formData) => {
                      formData.set("commentId", item.id);
                      run(() => deleteCommentAction(formData));
                    }}
                  >
                    <button type="submit" className="tlb-action" disabled={isPending}>Supprimer le commentaire</button>
                  </form>
                )}
              </div>
            ))}
          </div>
        )}
        {currentUserId && (
          <form
            className="tlb-comment-form"
            action={(formData) => {
              formData.set("postId", post.id);
              run(async () => {
                await createCommentAction(formData);
                setComment("");
              });
            }}
          >
            <label>
              <span>Commentaire</span>
              <input
                name="content"
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                placeholder="Écrire un commentaire…"
                disabled={!canComment || isPending}
              />
            </label>
            <div className="tlb-comment-controls">
              <span className="tlb-quota">{count}/{MAX_TEXT_LENGTH}</span>
              <button className="tlb-btn" type="submit" disabled={!canComment || !comment.trim() || count > MAX_TEXT_LENGTH || isPending}>
                Commenter
              </button>
            </div>
          </form>
        )}
        {error && <p className="tlb-error" role="alert">{error}</p>}
      </div>
    </article>
  );
}
