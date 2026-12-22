import NextAuth from "next-auth";
import Nodemailer from "next-auth/providers/nodemailer";
import { MongoDBAdapter } from "@auth/mongodb-adapter";
import { client, DB_NAME } from "@/lib/mongodb";
import { assignRandomUsername } from "@/lib/username";
import { MAX_USERS } from "@/lib/constants";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: MongoDBAdapter(client, { databaseName: DB_NAME }),
  providers: [
    Nodemailer({
      server: process.env.EMAIL_SERVER ?? "smtp://127.0.0.1:587",
      from: process.env.EMAIL_FROM ?? "Thelibrebook <no-reply@example.com>",
      maxAge: Number(process.env.EMAIL_MAX_AGE ?? 600),
    }),
  ],
  session: { strategy: "database" },
  pages: { signIn: "/login" },
  secret:
    process.env.AUTH_SECRET ??
    (process.env.NODE_ENV === "development" ? "dev-only-secret-change-me" : undefined),
  events: {
    async createUser({ user }) {
      if (user.id) {
        const db = client.db(DB_NAME);
        await assignRandomUsername(db, user.id).catch(() => {});
      }
    },
    async signIn({ user }) {
      if (user.id) {
        const db = client.db(DB_NAME);
        const doc = await db.collection("users").findOne(
          { _id: new (await import("mongodb")).ObjectId(user.id) },
          { projection: { handle: 1 } },
        ).catch(() => null);
        if (doc && !doc.handle) await assignRandomUsername(db, user.id).catch(() => {});
      }
    },
  },
  callbacks: {
    async signIn({ user, profile }) {
      const email = (user.email ?? profile?.email ?? "").toString().trim().toLowerCase();
      if (!email) return false;

      const db = client.db(DB_NAME);
      const existing = await db.collection("users").findOne(
        { email },
        { projection: { _id: 1 } },
      );
      if (existing) return true;

      const usersCount = await db.collection("users").countDocuments();
      if (usersCount >= MAX_USERS) {
        return "/login?error=max_users";
      }
      return true;
    },
    async session({ session, user }) {
      if (session.user) {
        session.user.id = user.id;
      }
      return session;
    },
  },
});
