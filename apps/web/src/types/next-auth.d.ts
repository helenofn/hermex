import "next-auth/jwt";

declare module "next-auth/jwt" {
  interface JWT {
    /** Token da API. Fica só no cookie criptografado: não copie para a session. */
    accessToken?: string;
    /** Expiração do token da API, em milissegundos. */
    accessTokenExpires?: number;
  }
}
