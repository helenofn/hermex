import type { JWT } from "next-auth/jwt";

/** Devolve o token da API, ou null se não houver sessão ou se ela expirou. */
export function readAccessToken(
  token: JWT | null,
  now = Date.now(),
): string | null {
  if (!token?.accessToken || !token.accessTokenExpires) return null;
  return token.accessTokenExpires > now ? token.accessToken : null;
}
