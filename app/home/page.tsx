import { redirect } from "next/navigation";
import { auth } from "@/auth";

export const dynamic = "force-dynamic";

// Après le lien magique, on arrive sur son profil, comme en 2005.
// /home reste un raccourci : connecté vers le profil, sinon vers le login.
export default async function Page() {
  const session = await auth();
  redirect(session?.user?.id ? "/profile" : "/login");
}
