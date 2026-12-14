import { validateEnv } from './env.js';

const valid = {
  DATABASE_URL: 'postgresql://localhost/hermex',
  JWT_SECRET: 'x'.repeat(32),
  GOOGLE_CLIENT_ID: 'client-id',
};

describe('validateEnv', () => {
  it('usa a porta 3001 por padrão', () => {
    expect(validateEnv(valid).PORT).toBe(3001);
  });

  it('lista todas as variáveis ausentes de uma vez', () => {
    expect(() => validateEnv({})).toThrow(
      /DATABASE_URL[\s\S]*JWT_SECRET[\s\S]*GOOGLE_CLIENT_ID/,
    );
  });

  it('recusa um JWT_SECRET curto', () => {
    expect(() => validateEnv({ ...valid, JWT_SECRET: 'curto' })).toThrow(
      /JWT_SECRET deve ter/,
    );
  });
});
