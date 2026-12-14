import "server-only";
import { print } from "graphql";
import type { LoginWithGoogleMutation as LoginResult } from "@/gql/graphql";
import { LoginWithGoogleMutation } from "@/graphql/auth";
import { requireEnv } from "./env";

/** Troca o ID token do Google por um token da API. */
export async function loginWithGoogle(
  idToken: string,
): Promise<LoginResult["loginWithGoogle"]> {
  const response = await fetch(requireEnv("API_URL"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: print(LoginWithGoogleMutation),
      variables: { idToken },
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  const { data, errors } = (await response.json()) as {
    data?: LoginResult | null;
    errors?: { message: string }[];
  };
  if (!data) {
    throw new Error(
      `Login recusado pela API: ${errors?.[0]?.message ?? response.status}`,
    );
  }
  return data.loginWithGoogle;
}
