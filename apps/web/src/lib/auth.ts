import "server-only";
import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { loginWithGoogle } from "./api-login";
import { requireEnv } from "./env";

// Igual à validade do token emitido pela API.
const SESSION_MAX_AGE = 24 * 60 * 60;

export const authCallbacks: NonNullable<NextAuthOptions["callbacks"]> = {
  async jwt({ token, account }) {
    // `account` só vem no momento do login.
    if (!account) return token;
    if (!account.id_token) throw new Error("O Google não enviou o ID token");

    const { accessToken, expiresAt, user } = await loginWithGoogle(
      account.id_token,
    );
    return {
      ...token,
      sub: user.id,
      accessToken,
      accessTokenExpires: Date.parse(expiresAt),
    };
  },
};

/** Função, e não constante, para o build não depender dos segredos. */
export function getAuthOptions(): NextAuthOptions {
  return {
    secret: requireEnv("NEXTAUTH_SECRET"),
    session: { strategy: "jwt", maxAge: SESSION_MAX_AGE },
    pages: { signIn: "/login", error: "/login" },
    providers: [
      GoogleProvider({
        clientId: requireEnv("GOOGLE_CLIENT_ID"),
        clientSecret: requireEnv("GOOGLE_CLIENT_SECRET"),
      }),
    ],
    callbacks: authCallbacks,
  };
}
