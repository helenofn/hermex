import "server-only";
import type { NextRequest } from "next/server";
import { cookies } from "next/headers";
import { getToken } from "next-auth/jwt";
import { readAccessToken } from "./token";

/** Token da API do usuário atual. Uso exclusivo do servidor. */
export async function getApiToken(): Promise<string | null> {
  // O getToken só usa `cookies` e `headers` da requisição.
  const req = { cookies: await cookies(), headers: new Headers() };
  return readAccessToken(
    await getToken({ req: req as unknown as NextRequest }),
  );
}
