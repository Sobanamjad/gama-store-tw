import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import AdminDashboardClient from './AdminDashboardClient';

export const instant = false;

export default async function DashboardPage() {
  const session = await auth();
  if (!session) redirect('/admin/login');

  const { prisma } = await import('@/lib/prisma');
  const [totalProducts, totalCategories, recentProducts] = await Promise.all([
    prisma.product.count(),
    prisma.product.groupBy({ by: ['category'] }).then((r) => r.length),
    prisma.product.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5,
      select: { id: true, name: true, slug: true, price: true, salePrice: true, category: true, status: true, image: true },
    }),
  ]);

  const inStock = await prisma.product.count({ where: { status: 'in-stock' } });
  const onSale  = await prisma.product.count({ where: { salePrice: { not: null } } });

  return (
    <AdminDashboardClient
      user={session.user}
      stats={{ totalProducts, totalCategories, inStock, onSale }}
      recentProducts={recentProducts}
    />
  );
}
