export interface Env {
  PORT: number;
  DATABASE_URL: string;
  JWT_SECRET: string;
  GOOGLE_CLIENT_ID: string;
}

const MIN_SECRET_LENGTH = 32;

/** Falha na inicialização, e não na primeira requisição, se faltar configuração. */
export function validateEnv(raw: Record<string, unknown>): Env {
  const errors: string[] = [];

  const required = (key: keyof Env): string => {
    const value = raw[key];
    if (typeof value === 'string' && value.trim() !== '') return value;
    errors.push(`${key} é obrigatória`);
    return '';
  };

  const port = Number(raw.PORT ?? 3001);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    errors.push('PORT deve ser uma porta válida');
  }

  const env: Env = {
    PORT: port,
    DATABASE_URL: required('DATABASE_URL'),
    JWT_SECRET: required('JWT_SECRET'),
    GOOGLE_CLIENT_ID: required('GOOGLE_CLIENT_ID'),
  };

  if (env.JWT_SECRET && env.JWT_SECRET.length < MIN_SECRET_LENGTH) {
    errors.push(`JWT_SECRET deve ter ao menos ${MIN_SECRET_LENGTH} caracteres`);
  }

  if (errors.length > 0) {
    throw new Error(
      `Configuração inválida (veja apps/api/.env.example):\n- ${errors.join('\n- ')}`,
    );
  }
  return env;
}
