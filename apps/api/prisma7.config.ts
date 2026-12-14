import 'dotenv/config';
import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'tsx prisma/seed.ts',
  },
  // Sem env(): `prisma generate` precisa funcionar mesmo sem um .env (ex.: CI).
  datasource: { url: process.env.DATABASE_URL ?? '' },
});
