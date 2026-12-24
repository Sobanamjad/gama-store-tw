import { NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { auth } from '@/lib/auth';

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { id } = await params;
    const { featured } = await request.json();

    const { prisma } = await import('@/lib/prisma');
    const product = await prisma.product.update({
      where: { id },
      data: { featured: Boolean(featured) },
    });

    revalidateTag('products', { expire: 0 });
    return NextResponse.json({ id: product.id, featured: product.featured });
  } catch (error) {
    console.error('Featured toggle error:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
