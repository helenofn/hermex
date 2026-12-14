"use client";

import { buttonClass } from "@/components/atoms/button";

export default function ErrorPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-4">
      <h1 className="text-xl font-semibold">Algo deu errado</h1>
      <p className="text-sm text-muted">
        O serviço pode estar indisponível. Tente novamente em instantes.
      </p>
      <button
        type="button"
        className={buttonClass()}
        onClick={() => window.location.reload()}
      >
        Tentar novamente
      </button>
    </main>
  );
}
