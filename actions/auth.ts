"use server";

import { redirect } from "next/navigation";
import { MAX_USERS } from "@/lib/constants";

function cleanString(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function sendMagicLinkAction(formData: FormData) {
  const email = cleanString(formData.get("email")).toLowerCase();
  if (!email) redirect("/login?error=1");

  // Import différé : la configuration Auth.js (et sa connexion MongoDB)
  // n'est chargée qu'au moment où le formulaire est réellement soumis.
  const { client, DB_NAME } = await import("@/lib/mongodb");
  const db = client.db(DB_NAME);
  const existing = await db.collection("users").findOne({ email }, { projection: { _id: 1 } });
  if (!existing) {
    const usersCount = await db.collection("users").countDocuments();
    if (usersCount >= MAX_USERS) {
      redirect("/login?error=max_users");
    }
  }

  const { signIn } = await import("@/auth");
  let failed = false;
  try {
    const result = await signIn("nodemailer", {
      email,
      redirect: false,
      callbackUrl: "/",
    });
    failed = Boolean(result && typeof result === "object" && "error" in result && result.error);
    if (failed) {
      console.error("[magic-link] signIn returned error:", (result as { error?: unknown }).error);
    }
  } catch (err) {
    console.error("[magic-link] signIn failed:", err);
    failed = true;
  }

  redirect(`/login?${failed ? "error=1" : "sent=1"}`);
}

export async function logoutAction() {
  const { signOut } = await import("@/auth");
  await signOut({ redirectTo: "/" });
}
