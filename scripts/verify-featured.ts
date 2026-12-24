import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../lib/generated/prisma/client';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  const total = await prisma.product.count();
  const featured = await prisma.product.count({ where: { featured: true } });
  console.log(`total=${total} featured=${featured}`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
