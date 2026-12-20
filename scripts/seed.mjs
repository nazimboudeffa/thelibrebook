// Importe les trois profils de 2005 et quelques messages de démonstration.
// Idempotent : relançable sans créer de doublons.
import { MongoClient, ObjectId } from "mongodb";

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/thelibrebook";
const dbName = process.env.MONGODB_DB || "thelibrebook";

const users = [
  {
    id: "000000000000000000000001",
    name: "Dupont",
    email: "dupont@example.com",
    handle: "dupont",
    screenname: "dupont",
    home_town: "Paris",
    school: "Harvard",
    high_school: "Carnot",
    picture: "default.jpg",
  },
  {
    id: "000000000000000000000002",
    name: "Durand",
    email: "durand@example.com",
    handle: "durand",
    screenname: "durand",
    home_town: "Paris",
    school: "Harvard",
    high_school: "Carnot",
    picture: "default.jpg",
  },
  {
    id: "000000000000000000000003",
    name: "Mark Zuckerberg",
    email: "mark.zuckerberg@facebook.com",
    handle: "zuck",
    screenname: "zuck",
    home_town: "San Francisco, CA",
    school: "Harvard",
    high_school: "MIT",
    picture: "1234567890.jpg",
  },
];

const client = new MongoClient(uri, { serverSelectionTimeoutMS: 2000 });

try {
  await client.connect();
  const db = client.db(dbName);

  await Promise.all(
    users.map(({ id, ...profile }) =>
      db.collection("users").updateOne(
        { _id: new ObjectId(id) },
        { $set: { ...profile, emailVerified: null } },
        { upsert: true },
      ),
    ),
  );

  await db.collection("users").createIndex({ handle: 1 }, { unique: true, sparse: true });
  await db.collection("users").createIndex({ email: 1 }, { unique: true, sparse: true });
  await db.collection("posts").createIndex({ createdAt: -1 });
  await db.collection("posts").createIndex({ authorId: 1, createdAt: -1 });
  await db.collection("likes").createIndex({ postId: 1, userId: 1 }, { unique: true });
  await db.collection("dailyMessages").createIndex({ userId: 1, day: 1 }, { unique: true });

  if ((await db.collection("posts").countDocuments()) === 0) {
    await db.collection("posts").insertMany([
      {
        authorId: "000000000000000000000003",
        content: "We are glad to see you in our community.",
        createdAt: new Date("2005-05-05T12:00:00.000Z"),
      },
      {
        authorId: "000000000000000000000001",
        content: "Welcome to Thelibrebook!",
        createdAt: new Date("2005-05-04T09:30:00.000Z"),
      },
    ]);
  }

  console.log(`Seed terminé dans la base "${dbName}" (${users.length} utilisateurs).`);
} finally {
  await client.close();
}
