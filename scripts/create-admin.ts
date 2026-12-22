import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../lib/generated/prisma/client';
import bcrypt from 'bcryptjs';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  const email = 'admin@gama-store.tw';
  const password = 'admin123456';
  const name = 'GAMA Admin';

  const hashed = await bcrypt.hash(password, 12);

  const existing = await prisma.adminUser.findUnique({ where: { email } });
  if (existing) {
    console.log('Admin already exists:', email);
    return;
  }

  await prisma.adminUser.create({
    data: { email, password: hashed, name },
  });

  console.log('✅ Admin created!');
  console.log('   Email   :', email);
  console.log('   Password:', password);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
