import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';

// Pode rodar várias vezes: o que já existe no banco é mantido.
const CATEGORIES = ['Hatch', 'Sedan', 'SUV', 'Minivan', 'Picape'];

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

try {
  const { count } = await prisma.category.createMany({
    data: CATEGORIES.map((name) => ({ name })),
    skipDuplicates: true,
  });
  console.log(`Categorias criadas: ${count} de ${CATEGORIES.length}`);
} finally {
  await prisma.$disconnect();
}
