import type { Db } from "mongodb";

/** Username aléatoire façon Social140 : user_ + 6 caractères. */
export function randomUsername(): string {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let suffix = "";
  for (let i = 0; i < 6; i++) suffix += chars[Math.floor(Math.random() * chars.length)];
  return `user_${suffix}`;
}

export async function assignRandomUsername(db: Db, userId: string): Promise<string> {
  const { ObjectId } = await import("mongodb");
  for (let attempt = 0; attempt < 10; attempt++) {
    const handle = randomUsername();
    const taken = await db.collection("users").findOne({ handle }, { projection: { _id: 1 } });
    if (!taken) {
      await db.collection("users").updateOne(
        { _id: new ObjectId(userId), handle: { $exists: false } },
        { $set: { handle } },
      );
      return handle;
    }
  }
  return randomUsername();
}
