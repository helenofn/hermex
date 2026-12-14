import type { ReactNode } from "react";
import { Header } from "@/components/organisms/header";

type DashboardTemplateProps = {
  title: string;
  userMenu: ReactNode;
  children: ReactNode;
};

export function DashboardTemplate({
  title,
  userMenu,
  children,
}: DashboardTemplateProps) {
  return (
    <>
      <Header>{userMenu}</Header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
        <h1 className="mb-6 text-2xl font-semibold">{title}</h1>
        {children}
      </main>
    </>
  );
}
