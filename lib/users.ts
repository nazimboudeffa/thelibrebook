import { ObjectId } from "mongodb";
import { getDb } from "@/lib/mongodb";
import { findLegacyUser, type LegacyUser } from "@/lib/legacy-users";

const fallback: LegacyUser = {
  id: "",
  name: "Utilisateur",
  member_since: "",
  last_update: "",
  school: "",
  status: "",
  sex: "",
  birthday: "",
  home_town: "",
  high_school: "",
  email: "",
  screenname: "",
  mobile: "",
  looking_for: "",
  interested_in: "",
  relationship: "",
  political_view: "",
  interests: "",
  favourite_music: "",
  picture: "default.jpg",
};

/** Profil depuis MongoDB, avec repli sur les tableaux PHP de 2005 si la base est absente. */
export async function getUserById(id: string): Promise<LegacyUser | undefined> {
  if (ObjectId.isValid(id)) {
    try {
      const db = await getDb();
      const doc = await db.collection("users").findOne({ _id: new ObjectId(id) });
      if (doc) {
        return {
          ...fallback,
          id,
          name: String(doc.handle ?? (doc.name && !String(doc.name).includes("@") ? doc.name : fallback.name)),
          email: String(doc.email ?? ""),
          screenname: String(doc.handle ?? doc.screenname ?? ""),
          school: String(doc.school ?? ""),
          home_town: String(doc.home_town ?? ""),
          high_school: String(doc.high_school ?? ""),
          picture: String(doc.picture ?? "default.jpg"),
          status: String(doc.status ?? ""),
          sex: String(doc.sex ?? ""),
          birthday: String(doc.birthday ?? ""),
          member_since: String(doc.member_since ?? ""),
          last_update: String(doc.last_update ?? ""),
          interests: String(doc.interests ?? ""),
          favourite_music: String(doc.favourite_music ?? ""),
          relationship: String(doc.relationship ?? ""),
          political_view: String(doc.political_view ?? ""),
          looking_for: String(doc.looking_for ?? ""),
          interested_in: String(doc.interested_in ?? ""),
          mobile: String(doc.mobile ?? ""),
        };
      }
    } catch {
      // MongoDB indisponible : on retombe sur les données figées de 2005.
    }
  }
  return findLegacyUser(id);
}
