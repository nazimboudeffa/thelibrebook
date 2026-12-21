import { getDb } from "@/lib/mongodb";
import { legacyUsers } from "@/lib/legacy-users";

export type SearchResult = {
  id: string;
  name: string;
  email: string;
  school: string;
  picture: string;
};

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function searchUsers(query: string, school?: string): Promise<SearchResult[]> {
  const term = query.trim();
  const schoolTerm = school?.trim() ?? "";

  const fallback = legacyUsers
    .filter((user) => {
      const matchSchool = schoolTerm
        ? user.school.toLowerCase().includes(schoolTerm.toLowerCase())
        : true;
      const matchTerm =
        !term ||
        [user.name, user.email, user.screenname, user.school]
          .join(" ")
          .toLowerCase()
          .includes(term.toLowerCase());
      return matchSchool && matchTerm;
    })
    .map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      school: user.school,
      picture: user.picture,
    }));

  try {
    const db = await getDb();
    const regex = new RegExp(escapeRegExp(term || schoolTerm), "i");
    const filter = schoolTerm
      ? { school: regex }
      : {
          $or: [
            { name: regex },
            { email: regex },
            { handle: regex },
            { screenname: regex },
            { school: regex },
          ],
        };

    const docs = await db
      .collection("users")
      .find(filter)
      .limit(20)
      .project({ name: 1, email: 1, handle: 1, screenname: 1, school: 1, picture: 1 })
      .toArray();

    return docs.map((doc) => ({
      id: String(doc._id),
      name: String(doc.handle ?? (doc.name && !String(doc.name).includes("@") ? doc.name : doc.screenname ?? "Utilisateur")),
      email: String(doc.email ?? ""),
      school: String(doc.school ?? ""),
      picture: String(doc.picture ?? "default.jpg"),
    }));
  } catch {
    return fallback;
  }
}
