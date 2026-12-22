"use server";

import { ObjectId } from "mongodb";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getDb } from "@/lib/mongodb";
import { isUsernameReserved } from "@/lib/reserved-usernames";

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

  const handle = clean(formData.get("handle"), 20).replace(/^@+/, "").toLowerCase();
  if (handle) {
    if (!/^[a-z0-9_]{2,20}$/.test(handle)) redirect("/edit_profile?error=handle");
    if (isUsernameReserved(handle)) redirect("/edit_profile?error=reserved");
  }

  const db = await getDb();
  if (handle) {
    const taken = await db.collection("users").findOne(
      { handle, _id: { $ne: new ObjectId(userId) } },
      { projection: { _id: 1 } },
    );
    if (taken) redirect("/edit_profile?error=taken");
    (update as Record<string, string>).handle = handle;
  }
  await db.collection("users").updateOne({ _id: new ObjectId(userId) }, { $set: update });
  redirect(`/profile/${userId}`);
}
