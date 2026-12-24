import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from './generated/prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient() {
  if (typeof window !== 'undefined') {
    throw new Error('PrismaClient cannot be used on the client side');
  }
  const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
    // Neon (serverless Postgres) cold starts can take >10s on the first
    // connection, so give the pool generous connect/keep-alive settings.
    connectionTimeoutMillis: 30000,
    idleTimeoutMillis: 30000,
    max: 10,
    keepAlive: true,
    keepAliveInitialDelayMillis: 10000,
  });
  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}
