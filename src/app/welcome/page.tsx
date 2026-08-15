import { WelcomeView } from "@/components/WelcomeView";
import { getProfile, getSessionUser } from "@/lib/access";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Welcome",
  robots: { index: false, follow: false },
};

export default async function WelcomePage() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/join?next=/welcome");
  }
  const profile = await getProfile();

  return (
    <WelcomeView
      hasAccess={Boolean(profile?.has_access)}
      discordUrl={process.env.NEXT_PUBLIC_DISCORD_INVITE_URL ?? ""}
      supportEmail="EDIT: support email"
    />
  );
}
