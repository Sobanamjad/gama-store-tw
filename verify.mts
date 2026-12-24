import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from './lib/generated/prisma/clieconst prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
const total = await prisma.product.count();
const featured = await prisma.product.count({ where: { featured: true } });
console.log('total=' + total + ' featured=' + featured);
await prisma.$disconnect();
