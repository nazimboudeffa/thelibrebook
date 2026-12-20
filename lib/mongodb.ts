import { MongoClient, type Db } from "mongodb";

export const DB_NAME = process.env.MONGODB_DB || "thelibrebook";

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/thelibrebook";

/**
 * Client volontairement NON connecté au chargement du module : le driver MongoDB
 * recommande cela pour éviter les rejets de promesse non gérés pendant `next build`.
 * La connexion est ouverte au premier appel à getDb() (ou par l'adapter Auth.js).
 */
export const client = new MongoClient(uri, { serverSelectionTimeoutMS: 2000 });

export async function getDb(): Promise<Db> {
  await client.connect();
  return client.db(DB_NAME);
}
