"use server";

import { revalidatePath } from "next/cache";
import { ObjectId } from "mongodb";
import { auth } from "@/auth";
import { getDb } from "@/lib/mongodb";
import { ensureIndexes } from "@/lib/indexes";
import { validateText } from "@/lib/text";
import { pruneOldMessages } from "@/lib/retention";
import { releaseDailyMessage, reserveDailyMessage } from "@/lib/daily-limit";
import { isBlocked } from "@/lib/admin";
import { cleanProfanity } from "@/lib/profanity";

async function requireUserId() {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) throw new Error("Connexion requise.");
  return userId;
}

async function requireNotBlocked(userId: string) {
  const db = await getDb();
  if (await isBlocked(db, userId)) {
    throw new Error("Votre compte est bloqué par la modération.");
  }
}

function parseObjectId(value: unknown, label: string) {
  const raw = String(value ?? "");
  if (!ObjectId.isValid(raw)) throw new Error(`${label} invalide.`);
  return new ObjectId(raw);
}

export async function createPostAction(formData: FormData) {
  const userId = await requireUserId();
  await requireNotBlocked(userId);
  const content = cleanProfanity(validateText(formData.get("content")));

  await ensureIndexes();
  const db = await getDb();
  const now = new Date();
  const day = await reserveDailyMessage(db, userId, now);

  try {
    await db.collection("posts").insertOne({ authorId: userId, content, createdAt: now });
  } catch (error) {
    await releaseDailyMessage(db, userId, day).catch(() => {});
    throw error;
  }

  try {
    await pruneOldMessages(db);
  } catch (err) {
    console.error("Erreur lors du nettoyage des anciens messages:", err);
  }

  revalidatePath("/", "layout");
}

export async function createCommentAction(formData: FormData) {
  const userId = await requireUserId();
  await requireNotBlocked(userId);
  const postId = parseObjectId(formData.get("postId"), "Post");
  const content = cleanProfanity(validateText(formData.get("content")));

  await ensureIndexes();
  const db = await getDb();

  const post = await db.collection("posts").findOne({ _id: postId }, { projection: { _id: 1 } });
  if (!post) throw new Error("Post introuvable.");

  const now = new Date();
  const day = await reserveDailyMessage(db, userId, now);

  try {
    await db.collection("comments").insertOne({
      postId,
      authorId: userId,
      content,
      createdAt: now,
    });
  } catch (error) {
    await releaseDailyMessage(db, userId, day).catch(() => {});
    throw error;
  }

  try {
    await pruneOldMessages(db);
  } catch (err) {
    console.error("Erreur lors du nettoyage des anciens messages:", err);
  }

  revalidatePath("/", "layout");
}

export async function toggleLikeAction(formData: FormData) {
  const userId = await requireUserId();
  await requireNotBlocked(userId);
  const postId = parseObjectId(formData.get("postId"), "Post");

  await ensureIndexes();
  const db = await getDb();
  const likes = db.collection("likes");

  const existing = await likes.findOne({ postId, userId });
  if (existing) {
    await likes.deleteOne({ _id: existing._id });
  } else {
    try {
      await likes.insertOne({ postId, userId, createdAt: new Date() });
    } catch {
      // Conflit d'unicité en cas de double clic : on ignore.
    }
  }

  revalidatePath("/", "layout");
}

export async function deletePostAction(formData: FormData) {
  const userId = await requireUserId();
  const postId = parseObjectId(formData.get("postId"), "Post");

  await ensureIndexes();
  const db = await getDb();

  const post = await db.collection("posts").findOne(
    { _id: postId },
    { projection: { authorId: 1 } },
  );
  if (!post) throw new Error("Post introuvable.");
  if (String(post.authorId) !== userId) {
    throw new Error("Vous ne pouvez supprimer que vos propres messages.");
  }

  await db.collection("posts").deleteOne({ _id: postId });
  await Promise.all([
    db.collection("comments").deleteMany({ postId }),
    db.collection("likes").deleteMany({ postId }),
  ]);

  revalidatePath("/", "layout");
}

export async function deleteCommentAction(formData: FormData) {
  const userId = await requireUserId();
  const commentId = parseObjectId(formData.get("commentId"), "Commentaire");

  await ensureIndexes();
  const db = await getDb();

  const comment = await db.collection("comments").findOne(
    { _id: commentId },
    { projection: { authorId: 1 } },
  );
  if (!comment) throw new Error("Commentaire introuvable.");
  if (String(comment.authorId) !== userId) {
    throw new Error("Vous ne pouvez supprimer que vos propres commentaires.");
  }

  await db.collection("comments").deleteOne({ _id: commentId });

  revalidatePath("/", "layout");
}
