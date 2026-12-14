/** Lê uma variável obrigatória e falha com uma mensagem clara se ela faltar. */
export function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} não definida (veja apps/web/.env.example)`);
  }
  return value;
}
