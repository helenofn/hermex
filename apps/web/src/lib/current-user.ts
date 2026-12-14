import "server-only";
import { CombinedGraphQLErrors } from "@apollo/client/errors";
import { redirect } from "next/navigation";
import { cache } from "react";
import type { MeQuery as MeResult } from "@/gql/graphql";
import { MeQuery } from "@/graphql/auth";
import { query } from "./apollo/server";

export type CurrentUser = MeResult["me"];

/** Usuário autenticado segundo a API. Sem sessão válida, vai para o login. */
export const getCurrentUser = cache(async (): Promise<CurrentUser> => {
  try {
    const { data } = await query({ query: MeQuery });
    if (data) return data.me;
  } catch (error) {
    const unauthenticated =
      CombinedGraphQLErrors.is(error) &&
      error.errors.some((e) => e.extensions?.code === "UNAUTHENTICATED");
    if (!unauthenticated) throw error;
  }
  redirect("/login");
});
