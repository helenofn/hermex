import { getApiToken } from "@/lib/api-token";
import { requireEnv } from "@/lib/env";

const error = (status: number, message: string) =>
  Response.json({ errors: [{ message }] }, { status });

/**
 * Repassa à API as operações vindas do navegador, anexando o token no servidor.
 * Assim o token nunca chega ao JavaScript do cliente.
 */
export async function POST(request: Request) {
  // Formulários de outros sites não conseguem enviar JSON sem preflight (CSRF).
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return error(415, "Use application/json");
  }

  const token = await getApiToken();
  const headers = new Headers({
    "Content-Type": "application/json",
    Accept: request.headers.get("accept") ?? "application/json",
  });
  if (token) headers.set("Authorization", `Bearer ${token}`);

  try {
    const response = await fetch(requireEnv("API_URL"), {
      method: "POST",
      headers,
      body: await request.text(),
      cache: "no-store",
      signal: AbortSignal.timeout(30_000),
    });
    return new Response(response.body, {
      status: response.status,
      headers: {
        "Content-Type":
          response.headers.get("content-type") ?? "application/json",
        "Cache-Control": "no-store",
      },
    });
  } catch (cause) {
    console.error("Falha ao chamar a API", cause);
    return error(502, "API indisponível");
  }
}
