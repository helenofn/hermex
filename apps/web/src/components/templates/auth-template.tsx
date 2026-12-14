import type { ReactNode } from "react";
import { Logo } from "@/components/atoms/logo";

type AuthTemplateProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function AuthTemplate({
  title,
  description,
  children,
}: AuthTemplateProps) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 px-4 py-12">
      <Logo />
      <section className="w-full max-w-sm rounded-xl border border-border bg-surface p-6">
        <h1 className="text-xl font-semibold">{title}</h1>
        <p className="mt-1 mb-6 text-sm text-muted">{description}</p>
        {children}
      </section>
    </main>
  );
}
