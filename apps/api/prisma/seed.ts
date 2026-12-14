import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';

// Pode rodar várias vezes sem duplicar: categorias e locais são únicos por nome.
const CATEGORIES = ['Hatch', 'Sedan', 'SUV', 'Minivan', 'Picape'];

// Locais de exemplo, com endereços fictícios.
const LOCATIONS = [
  {
    name: 'Hermex Belo Horizonte',
    address: 'Avenida Exemplo, 300',
    city: 'Belo Horizonte',
    state: 'MG',
  },
  {
    name: 'Hermex Rio de Janeiro',
    address: 'Rua Exemplo, 200',
    city: 'Rio de Janeiro',
    state: 'RJ',
  },
  {
    name: 'Hermex São Paulo',
    address: 'Avenida Exemplo, 100',
    city: 'São Paulo',
    state: 'SP',
  },
];

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

try {
  const { count } = await prisma.category.createMany({
    data: CATEGORIES.map((name) => ({ name })),
    skipDuplicates: true,
  });
  console.log(`Categorias criadas: ${count} de ${CATEGORIES.length}`);

  // Upsert para que correções nos endereços acima cheguem ao banco.
  for (const { name, ...data } of LOCATIONS) {
    await prisma.location.upsert({
      where: { name },
      create: { name, ...data },
      update: data,
    });
  }
  console.log(`Locais criados ou atualizados: ${LOCATIONS.length}`);
} finally {
  await prisma.$disconnect();
}
