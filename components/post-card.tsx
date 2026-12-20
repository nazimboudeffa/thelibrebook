"use client";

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
  return new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function PostCard({ post, currentUserId }: { post: FeedPost; currentUserId?: string }) {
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
  const tooLong = charCount(comment) > MAX_TEXT_LENGTH;

  return (
    <table className="bordertable" width="100%" cellSpacing={0} cellPadding={2} border={0}>
      <tbody>
        <tr>
          <td className="white" style={{ backgroundColor: "#3B5998" }}>
            {post.author.name} <span className="medium">— {formatDate(post.createdAt)}</span>
          </td>
        </tr>
        <tr>
          <td>
            <p className="larger">{post.content}</p>
            <div className="medium">
              <form
                action={(formData) => {
                  const data = formData;
                  data.set("postId", post.id);
                  run(() => toggleLikeAction(data));
                }}
              >
                <input
                  className="inputsubmit"
                  type="submit"
                  value={`Like (${post.likesCount})`}
                  disabled={isPending || !currentUserId}
                />
              </form>
              {isMine && (
                <form
                  action={(formData) => {
                    const data = formData;
                    data.set("postId", post.id);
                    if (window.confirm("Supprimer ce message ?")) run(() => deletePostAction(data));
                  }}
                >
                  <input className="inputsubmit" type="submit" value="Delete" disabled={isPending} />
                </form>
              )}
            </div>
            {post.comments.length > 0 && (
              <table width="95%" cellSpacing={0} cellPadding={2} border={0}>
                <tbody>
                  {post.comments.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <b>{item.author.name}:</b> {item.content}{" "}
                        <span className="medium">{formatDate(item.createdAt)}</span>
                        {currentUserId === item.author.id && (
                          <form
                            action={(formData) => {
                              const data = formData;
                              data.set("commentId", item.id);
                              run(() => deleteCommentAction(data));
                            }}
                          >
                            <input className="inputsubmit" type="submit" value="x" disabled={isPending} />
                          </form>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {currentUserId && (
              <form
                action={(formData) => {
                  const data = formData;
                  data.set("postId", post.id);
                  run(async () => {
                    await createCommentAction(data);
                    setComment("");
                  });
                }}
              >
                <input
                  className="inputtext"
                  name="content"
                  value={comment}
                  onChange={(event) => setComment(event.target.value)}
                  size={50}
                  maxLength={280}
                />
                <input
                  className="inputsubmit"
                  type="submit"
                  value="Comment"
                  disabled={!comment.trim() || tooLong || isPending}
                />
              </form>
            )}
            {error && <p className="medium">{error}</p>}
          </td>
        </tr>
      </tbody>
    </table>
  );
}
