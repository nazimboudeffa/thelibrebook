"use client";

import { useState, useTransition } from "react";
import { createPostAction } from "@/actions/social";
import { MAX_TEXT_LENGTH, TOTAL_MESSAGE_LIMIT } from "@/lib/constants";
import { charCount } from "@/lib/text";

export function MessageComposer({ canPost }: { canPost: boolean }) {
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const count = charCount(content);
  const disabled = !content.trim() || count > MAX_TEXT_LENGTH || isPending || !canPost;

  return (
    <form
      className="tlb-status-box tlb-composer"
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
      <label htmlFor="feed-content"><b>Quoi de neuf ?</b></label>
      <textarea
        id="feed-content"
        name="content"
        value={content}
        onChange={(event) => setContent(event.target.value)}
        rows={3}
        placeholder="Partagez votre message…"
        disabled={!canPost || isPending}
      />
      <div className="tlb-composer-controls">
        <span className="tlb-quota">{count}/{MAX_TEXT_LENGTH} caractères</span>
        <button className="tlb-btn" type="submit" disabled={disabled}>
          {isPending ? "Publication…" : "Partager"}
        </button>
      </div>
      <div className="tlb-quota">
        1 publication ou commentaire par jour · réinitialisation à minuit UTC · {TOTAL_MESSAGE_LIMIT} messages au total
      </div>
      {error && <p className="tlb-error" role="alert">{error}</p>}
    </form>
  );
}
