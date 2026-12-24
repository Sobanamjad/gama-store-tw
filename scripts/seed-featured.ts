import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../lib/generated/prisma/client';

// Marks every product as featured so the homepage shows all products.
// Run with: npx tsx --env-file=.env scripts/seed-featured.ts
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  const result = await prisma.product.updateMany({
    data: { featured: true },
  });
  console.log(`✅ Marked ${result.count} products as featured`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
