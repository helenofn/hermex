"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { Button } from "@/components/atoms/button";

export function GoogleSignInButton({ callbackUrl }: { callbackUrl: string }) {
  const [pending, setPending] = useState(false);

  async function handleClick() {
    setPending(true);
    try {
      // O NextAuth só aceita callbackUrl da mesma origem.
      await signIn("google", { callbackUrl });
    } catch {
      setPending(false);
    }
  }

  return (
    <Button
      variant="outline"
      className="w-full"
      disabled={pending}
      onClick={handleClick}
    >
      <svg aria-hidden viewBox="0 0 48 48" className="size-5">
        <path
          fill="#4285F4"
          d="M45.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8c-.5 2.8-2.1 5.1-4.4 6.7v5.5h7.1c4.2-3.8 6.6-9.5 6.6-16.2z"
        />
        <path
          fill="#34A853"
          d="M24 46c5.9 0 10.9-2 14.5-5.3l-7.1-5.5c-2 1.3-4.5 2.1-7.4 2.1-5.7 0-10.5-3.8-12.2-9H4.5V34C8.1 41.1 15.4 46 24 46z"
        />
        <path
          fill="#FBBC05"
          d="M11.8 28.3c-.4-1.3-.7-2.8-.7-4.3s.3-3 .7-4.3V14H4.5C3 17 2.1 20.4 2.1 24s.9 7 2.4 10l7.3-5.7z"
        />
        <path
          fill="#EA4335"
          d="M24 10.7c3.2 0 6.1 1.1 8.4 3.3l6.3-6.3C34.9 4.1 29.9 2 24 2 15.4 2 8.1 6.9 4.5 14l7.3 5.7c1.7-5.2 6.5-9 12.2-9z"
        />
      </svg>
      {pending ? "Redirecionando…" : "Entrar com Google"}
    </Button>
  );
}
