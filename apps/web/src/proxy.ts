import { withAuth } from "next-auth/middleware";
import { readAccessToken } from "@/lib/token";

// Primeira barreira, só para redirecionar cedo. Quem autoriza de fato é a API.
export default withAuth({
  pages: { signIn: "/login" },
  callbacks: { authorized: ({ token }) => readAccessToken(token) !== null },
});

export const config = { matcher: ["/dashboard/:path*"] };
