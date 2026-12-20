import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { LegacyShell } from "@/components/legacy-shell";
import { LoggedLeftPanel } from "@/components/left-panels";
import { ProfileLayout } from "@/components/profile-card";
import { getUserById } from "@/lib/users";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function ProfilePage({ params }: Props) {
  const { id } = await params;
  const user = await getUserById(id);
  if (!user) notFound();

  const session = await auth();
  const isMe = session?.user?.id === id || (!session && id === "3");

  return (
    <LegacyShell logged leftPanel={<LoggedLeftPanel />}>
      <ProfileLayout user={user} isMe={isMe} />
    </LegacyShell>
  );
}
