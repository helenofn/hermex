import Link from "next/link";
import { buttonClass } from "@/components/atoms/button";
import { Header } from "@/components/organisms/header";

export default function HomePage() {
  return (
    <>
      <Header>
        <Link href="/login" className={buttonClass("outline")}>
          Entrar
        </Link>
      </Header>
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-start justify-center gap-6 px-4 py-16">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Locadora de veículos
        </h1>
        <p className="max-w-prose text-muted">
          Entre com sua conta Google para acessar a Hermex.
        </p>
        <Link href="/dashboard" className={buttonClass()}>
          Acessar minha conta
        </Link>
      </main>
    </>
  );
}
