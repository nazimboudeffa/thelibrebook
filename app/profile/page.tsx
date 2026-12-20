import { redirect } from "next/navigation";
import { auth } from "@/auth";

export const dynamic = "force-dynamic";

export default async function ProfileIndex() {
  const session = await auth();
  redirect(`/profile/${session?.user?.id ?? "3"}`);
}
