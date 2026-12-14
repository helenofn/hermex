import "server-only";
import { HttpLink } from "@apollo/client";
import { SetContextLink } from "@apollo/client/link/context";
import {
  ApolloClient,
  InMemoryCache,
  registerApolloClient,
} from "@apollo/client-integration-nextjs";
import { getApiToken } from "../api-token";
import { requireEnv } from "../env";

/**
 * Cliente dos server components: fala direto com a API.
 * Use `PreloadQuery` para entregar dados autenticados a client components.
 */
export const { getClient, query, PreloadQuery } = registerApolloClient(() => {
  const auth = new SetContextLink(async ({ headers }) => {
    const token = await getApiToken();
    return {
      headers: token ? { ...headers, authorization: `Bearer ${token}` } : headers,
    };
  });
  return new ApolloClient({
    cache: new InMemoryCache(),
    link: auth.concat(
      new HttpLink({
        uri: requireEnv("API_URL"),
        fetchOptions: { cache: "no-store" },
      }),
    ),
  });
});
