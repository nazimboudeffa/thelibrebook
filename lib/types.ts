import type { ObjectId } from "mongodb";

export type PostDoc = {
  _id: ObjectId;
  authorId: string;
  content: string;
  createdAt: Date;
};

export type CommentDoc = {
  _id: ObjectId;
  postId: ObjectId;
  authorId: string;
  content: string;
  createdAt: Date;
};

export type LikeDoc = {
  _id: ObjectId;
  postId: ObjectId;
  userId: string;
  createdAt: Date;
};

export type FeedAuthor = {
  id: string;
  name: string;
  handle?: string;
};

export type FeedPost = {
  id: string;
  content: string;
  createdAt: string;
  author: FeedAuthor;
  likesCount: number;
  likedByMe: boolean;
  comments: {
    id: string;
    content: string;
    createdAt: string;
    author: FeedAuthor;
  }[];
};

export type ProfileComment = {
  id: string;
  content: string;
  createdAt: string;
  author: FeedAuthor;
  post: { id: string; content: string } | null;
};
