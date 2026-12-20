import { ObjectId, type Db } from "mongodb";

/** Un compte bloqué par la modération ne peut plus publier. */
export async function isBlocked(db: Db, userId: string) {
  if (!ObjectId.isValid(userId)) return false;
  const row = await db
    .collection("blockedUsers")
    .findOne({ _id: new ObjectId(userId) }, { projection: { _id: 1 } });
  return Boolean(row);
}
