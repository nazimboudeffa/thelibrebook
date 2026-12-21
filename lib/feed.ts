import { ObjectId, type Db } from "mongodb";
import { getDb } from "@/lib/mongodb";
import { ensureIndexes } from "@/lib/indexes";
import { FEED_LIMIT } from "@/lib/constants";
import type { FeedAuthor, FeedPost, ProfileComment } from "@/lib/types";

type UserRecord = {
  _id?: unknown;
  name?: string | null;
  email?: string | null;
  handle?: string;
  screenname?: string;
};

function displayName(user?: UserRecord): FeedAuthor {
  if (!user) return { id: "", name: "Utilisateur" };
  const id = user._id ? String(user._id) : "";
  if (user.name?.trim() && !user.name.includes("@")) return { id, name: user.name, handle: user.handle ?? user.screenname };
  if (user.handle?.trim()) return { id, name: user.handle, handle: user.handle };
  if (user.handle?.trim()) return { id, name: user.handle, handle: user.handle };
  if (user.screenname?.trim()) return { id, name: user.screenname, handle: user.screenname };
  return { id, name: "Utilisateur" };
}

async function loadAuthors(db: Db, ids: string[]) {
  const objectIds = Array.from(new Set(ids))
    .filter(ObjectId.isValid)
    .map((id) => new ObjectId(id));
  if (objectIds.length === 0) return new Map<string, UserRecord>();

  const users = await db
    .collection<UserRecord>("users")
    .find({ _id: { $in: objectIds } })
    .project({ name: 1, email: 1, handle: 1, screenname: 1 })
    .toArray();

  return new Map(users.map((user) => [String(user._id), user]));
}

export async function getFeed(currentUserId?: string): Promise<FeedPost[]> {
  await ensureIndexes();
  const db = await getDb();

  const posts = await db
    .collection("posts")
    .find({})
    .sort({ createdAt: -1 })
    .limit(FEED_LIMIT)
    .toArray();

  return hydratePosts(db, posts, currentUserId);
}

export async function getPostsByAuthor(
  authorId: string,
  currentUserId?: string,
  limit = FEED_LIMIT,
): Promise<FeedPost[]> {
  await ensureIndexes();
  const db = await getDb();
  const posts = await db
    .collection("posts")
    .find({ authorId })
    .sort({ createdAt: -1 })
    .limit(limit)
    .toArray();
  return hydratePosts(db, posts, currentUserId);
}

async function hydratePosts(db: Db, posts: any[], currentUserId?: string): Promise<FeedPost[]> {
  if (posts.length === 0) return [];

  const postIds = posts.map((post) => post._id as ObjectId);
  const [authors, likeCounts, myLikes, comments] = await Promise.all([
    loadAuthors(db, posts.map((post) => String(post.authorId))),
    db
      .collection("likes")
      .aggregate<{ _id: ObjectId; count: number }>([
        { $match: { postId: { $in: postIds } } },
        { $group: { _id: "$postId", count: { $sum: 1 } } },
      ])
      .toArray(),
    currentUserId
      ? db
          .collection("likes")
          .find({ postId: { $in: postIds }, userId: currentUserId })
          .project({ postId: 1 })
          .toArray()
      : Promise.resolve([]),
    db
      .collection("comments")
      .find({ postId: { $in: postIds } })
      .sort({ createdAt: 1 })
      .limit(200)
      .toArray(),
  ]);

  const likeCountByPost = new Map<string, number>(
    likeCounts.map((row) => [String(row._id), row.count]),
  );
  const likedSet = new Set(myLikes.map((like) => String(like.postId)));
  const commentAuthors = await loadAuthors(db, comments.map((comment) => String(comment.authorId)));

  const commentsByPost = new Map<string, FeedPost["comments"]>();
  for (const comment of comments) {
    const key = String(comment.postId);
    const list = commentsByPost.get(key) ?? [];
    list.push({
      id: String(comment._id),
      content: String(comment.content),
      createdAt: new Date(comment.createdAt).toISOString(),
      author: displayName(commentAuthors.get(String(comment.authorId))),
    });
    commentsByPost.set(key, list);
  }

  return posts.map((post) => ({
    id: String(post._id),
    content: String(post.content),
    createdAt: new Date(post.createdAt).toISOString(),
    author: displayName(authors.get(String(post.authorId))),
    likesCount: likeCountByPost.get(String(post._id)) ?? 0,
    likedByMe: likedSet.has(String(post._id)),
    comments: commentsByPost.get(String(post._id)) ?? [],
  }));
}

export async function getCommentsByAuthor(authorId: string): Promise<ProfileComment[]> {
  await ensureIndexes();
  const db = await getDb();
  const comments = await db
    .collection("comments")
    .find({ authorId })
    .sort({ createdAt: -1 })
    .limit(FEED_LIMIT)
    .toArray();
  return hydrateComments(db, comments);
}

export async function getRecentComments(limit = FEED_LIMIT): Promise<ProfileComment[]> {
  await ensureIndexes();
  const db = await getDb();
  const comments = await db.collection("comments").find({}).sort({ createdAt: -1 }).limit(limit).toArray();
  return hydrateComments(db, comments);
}

async function hydrateComments(db: Db, comments: any[]): Promise<ProfileComment[]> {
  if (comments.length === 0) return [];

  const postIds = Array.from(new Set(comments.map((comment) => String(comment.postId))))
    .filter(ObjectId.isValid)
    .map((id) => new ObjectId(id));

  const [posts, authors] = await Promise.all([
    postIds.length > 0
      ? db.collection("posts").find({ _id: { $in: postIds } }).project({ content: 1 }).toArray()
      : Promise.resolve([]),
    loadAuthors(db, comments.map((comment) => String(comment.authorId))),
  ]);

  const postsById = new Map(posts.map((post) => [String(post._id), post]));

  return comments.map((comment) => {
    const post = postsById.get(String(comment.postId));
    return {
      id: String(comment._id),
      content: String(comment.content),
      createdAt: new Date(comment.createdAt).toISOString(),
      author: displayName(authors.get(String(comment.authorId))),
      post: post ? { id: String(post._id), content: String(post.content) } : null,
    };
  });
}
