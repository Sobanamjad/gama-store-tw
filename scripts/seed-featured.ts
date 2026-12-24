import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../lib/generated/prisma/client';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const featuredSlugs = [
  'tesla-c-series', 't500', 't400', 'water-coating',
  'wheel-cleaner', 'air-filter', 'sunshade', 'ppf-s10',
  'ice-shield-front', 'gtx7a', 'gtx7b', 'gtx5l',
];

async function main() {
  const result = await prisma.product.updateMany({
    where: { slug: { in: featuredSlugs } },
    data: { featured: true },
  });
  console.log(`✅ Marked ${result.count} products as featured`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
