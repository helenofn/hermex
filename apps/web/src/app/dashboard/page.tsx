import type { Metadata } from "next";
import { Suspense } from "react";
import { UserMenu } from "@/components/molecules/user-menu";
import { ProfileCard } from "@/components/organisms/profile-card";
import { DashboardTemplate } from "@/components/templates/dashboard-template";
import { getCurrentUser } from "@/lib/current-user";

export const metadata: Metadata = { title: "Minha conta" };

export default function DashboardPage() {
  return (
    <DashboardTemplate
      title="Minha conta"
      userMenu={
        <Suspense fallback={null}>
          <CurrentUserMenu />
        </Suspense>
      }
    >
      <Suspense fallback={<p className="text-sm text-muted">Carregando…</p>}>
        <CurrentUserProfile />
      </Suspense>
    </DashboardTemplate>
  );
}

async function CurrentUserMenu() {
  const { name, picture } = await getCurrentUser();
  return <UserMenu name={name} picture={picture} />;
}

async function CurrentUserProfile() {
  const { name, email, createdAt } = await getCurrentUser();
  return <ProfileCard name={name} email={email} createdAt={createdAt} />;
}
