import { NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import { auth } from '@/lib/auth';

export async function GET() {
  try {
    const session = await auth();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const { prisma } = await import('@/lib/prisma');
    const products = await prisma.product.findMany({ orderBy: { createdAt: 'desc' } });
    return NextResponse.json(products);
  } catch (error) {
    console.error('Products GET error:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const body = await request.json();
    const { name, slug, image, price, salePrice, priceMax, status, category, galleryImages, descriptionHtml } = body;

    if (!name || !slug || !image || !price || !status || !category) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const { prisma } = await import('@/lib/prisma');

    // Check slug unique
    const existing = await prisma.product.findUnique({ where: { slug } });
    if (existing) return NextResponse.json({ error: 'Slug already exists' }, { status: 409 });

    const product = await prisma.product.create({
      data: {
        name,
        slug,
        image,
        price: Number(price),
        salePrice: salePrice ? Number(salePrice) : null,
        priceMax: priceMax ? Number(priceMax) : null,
        status,
        category,
        galleryImages: galleryImages || [],
        descriptionHtml: descriptionHtml || '',
        featured: false,
      },
    });
    revalidateTag('products', { expire: 0 });
    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error('Products POST error:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const session = await auth();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const body = await request.json();
    const { id, name, slug, image, price, salePrice, priceMax, status, category, galleryImages, descriptionHtml } = body;

    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

    const { prisma } = await import('@/lib/prisma');
    const product = await prisma.product.update({
      where: { id },
      data: {
        name, slug, image,
        price: Number(price),
        salePrice: salePrice ? Number(salePrice) : null,
        priceMax: priceMax ? Number(priceMax) : null,
        status, category,
        galleryImages: galleryImages || [],
        descriptionHtml: descriptionHtml || '',
      },
    });
    revalidateTag('products', { expire: 0 });
    return NextResponse.json(product);
  } catch (error) {
    console.error('Products PUT error:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const session = await auth();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const id = new URL(request.url).searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });
    const { prisma } = await import('@/lib/prisma');
    await prisma.product.delete({ where: { id } });
    revalidateTag('products', { expire: 0 });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Products DELETE error:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
