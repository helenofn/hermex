import type { Metadata } from "next";
import { Suspense } from "react";
import { GoogleSignInButton } from "@/components/molecules/google-sign-in-button";
import { AuthTemplate } from "@/components/templates/auth-template";

export const metadata: Metadata = { title: "Entrar" };

type SearchParams = PageProps<"/login">["searchParams"];

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <AuthTemplate
      title="Entrar"
      description="Use sua conta Google. No primeiro acesso, seu cadastro é criado automaticamente."
    >
      <Suspense fallback={<div className="h-11" />}>
        <LoginForm searchParams={searchParams} />
      </Suspense>
    </AuthTemplate>
  );
}

async function LoginForm({ searchParams }: { searchParams: SearchParams }) {
  const { callbackUrl, error } = await searchParams;
  return (
    <div className="flex flex-col gap-4">
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error === "AccessDenied"
            ? "O acesso foi negado pelo Google."
            : "Não foi possível entrar. Tente novamente."}
        </p>
      )}
      <GoogleSignInButton
        callbackUrl={
          typeof callbackUrl === "string" ? callbackUrl : "/dashboard"
        }
      />
    </div>
  );
}
