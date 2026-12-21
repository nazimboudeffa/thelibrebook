"use server";

import { redirect } from "next/navigation";

function cleanString(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function sendMagicLinkAction(formData: FormData) {
  const email = cleanString(formData.get("email"));
  if (!email) redirect("/login?error=1");

  // Import différé : la configuration Auth.js (et sa connexion MongoDB)
  // n'est chargée qu'au moment où le formulaire est réellement soumis.
  const { signIn } = await import("@/auth");
  let failed = false;
  try {
    const result = await signIn("nodemailer", {
      email,
      redirect: false,
      callbackUrl: "/profile",
    });
    failed = Boolean(result && typeof result === "object" && "error" in result && result.error);
  } catch {
    failed = true;
  }

  redirect(`/login?${failed ? "error=1" : "sent=1"}`);
}

export async function logoutAction() {
  const { signOut } = await import("@/auth");
  await signOut({ redirectTo: "/" });
}
