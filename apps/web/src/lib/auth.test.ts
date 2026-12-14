import type { Account } from "next-auth";
import { afterEach, describe, expect, it, vi } from "vitest";
import { authCallbacks } from "./auth";
import { readAccessToken } from "./token";

const EXPIRES_AT = "2030-01-01T00:00:00.000Z";
const jwt = (account: Partial<Account> | null) =>
  authCallbacks.jwt!({
    token: { name: "Ana" },
    account,
  } as Parameters<NonNullable<typeof authCallbacks.jwt>>[0]);

const mockApi = (body: unknown) => {
  vi.stubEnv("API_URL", "http://api.test/graphql");
  const fetchMock = vi.fn(async () => Response.json(body));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
};

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("callback jwt", () => {
  it("troca o ID token do Google pelo token da API no login", async () => {
    mockApi({
      data: {
        loginWithGoogle: {
          accessToken: "api-token",
          expiresAt: EXPIRES_AT,
          user: { id: "user-1" },
        },
      },
    });
    expect(await jwt({ id_token: "google-token" })).toEqual({
      name: "Ana",
      sub: "user-1",
      accessToken: "api-token",
      accessTokenExpires: Date.parse(EXPIRES_AT),
    });
  });

  it("não chama a API fora do login", async () => {
    const fetchMock = mockApi({});
    expect(await jwt(null)).toEqual({ name: "Ana" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("interrompe o login quando a API recusa", async () => {
    mockApi({ data: null, errors: [{ message: "Token inválido" }] });
    await expect(jwt({ id_token: "x" })).rejects.toThrow("Token inválido");
  });
});

describe("readAccessToken", () => {
  const token = { accessToken: "api-token", accessTokenExpires: 1000 };

  it("devolve o token enquanto ele é válido", () => {
    expect(readAccessToken(token, 999)).toBe("api-token");
  });

  it("devolve null sem sessão, sem token ou expirado", () => {
    expect(readAccessToken(null)).toBeNull();
    expect(readAccessToken({})).toBeNull();
    expect(readAccessToken(token, 1000)).toBeNull();
  });
});
