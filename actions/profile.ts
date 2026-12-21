"use server";

import { ObjectId } from "mongodb";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getDb } from "@/lib/mongodb";

function clean(value: FormDataEntryValue | null, max = 80): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function updateProfileAction(formData: FormData) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId || !ObjectId.isValid(userId)) redirect("/login");

  // Liste blanche : seuls ces champs sont modifiables, jamais les rôles.
  const update = {
    name: clean(formData.get("name")),
    home_town: clean(formData.get("home_town")),
    school: clean(formData.get("school")),
    interests: clean(formData.get("interests"), 140),
  };
  if (!update.name) redirect("/edit_profile?error=1");

  const db = await getDb();
  await db.collection("users").updateOne({ _id: new ObjectId(userId) }, { $set: update });
  redirect(`/profile/${userId}`);
}
