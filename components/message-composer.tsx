"use client";

import { useState, useTransition } from "react";
import { createPostAction } from "@/actions/social";
import { MAX_TEXT_LENGTH } from "@/lib/constants";
import { charCount } from "@/lib/text";

export function MessageComposer({ canPost }: { canPost: boolean }) {
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const count = charCount(content);
  const tooLong = count > MAX_TEXT_LENGTH;
  const disabled = !content.trim() || tooLong || isPending || !canPost;

  return (
    <table className="bordertable" width="100%" cellSpacing={0} cellPadding={2} border={0}>
      <tbody>
        <tr>
          <td className="white" style={{ backgroundColor: "#3B5998" }}>
            Write a message
          </td>
        </tr>
        <tr>
          <td>
            {!canPost ? (
              <p className="medium">
                Connectez-vous pour publier. Limite : 1 message par jour, 140 caractères.
              </p>
            ) : (
              <form
                action={(formData) => {
                  setError(null);
                  startTransition(async () => {
                    try {
                      await createPostAction(formData);
                      setContent("");
                    } catch (err) {
                      setError(err instanceof Error ? err.message : "Une erreur est survenue.");
                    }
                  });
                }}
              >
                <textarea
                  className="inputtext"
                  name="content"
                  value={content}
                  onChange={(event) => setContent(event.target.value)}
                  maxLength={280}
                  rows={3}
                  style={{ width: "95%", fontFamily: "tahoma,arial,sans-serif", fontSize: 12 }}
                  placeholder="What's on your mind?"
                />
                <br />
                <span className="medium">
                  {count}/{MAX_TEXT_LENGTH}
                </span>
                &nbsp;
                <input
                  className="inputsubmit"
                  type="submit"
                  value={isPending ? "Sending..." : "Publish"}
                  disabled={disabled}
                />
                {error && <p className="medium">{error}</p>}
              </form>
            )}
          </td>
        </tr>
      </tbody>
    </table>
  );
}
