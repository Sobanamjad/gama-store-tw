import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';

export async function GET() {
  try {
    const { prisma } = await import('@/lib/prisma');
    const items = await prisma.footerItem.findMany({ orderBy: [{ column: 'asc' }, { order: 'asc' }] });
    return NextResponse.json(items);
  } catch (error) {
    console.error('Footer GET error:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const { label, href, column, order } = await request.json();
    const { prisma } = await import('@/lib/prisma');
    const item = await prisma.footerItem.create({ data: { label, href: href || null, column: column || 1, order: order || 0 } });
    return NextResponse.json(item);
  } catch (error) {
    console.error('Footer POST error:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const { id, label, href, column, order } = await request.json();
    const { prisma } = await import('@/lib/prisma');
    const item = await prisma.footerItem.update({ where: { id }, data: { label, href: href || null, column: column || 1, order: order || 0 } });
    return NextResponse.json(item);
  } catch (error) {
    console.error('Footer PUT error:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const id = new URL(request.url).searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });
    const { prisma } = await import('@/lib/prisma');
    await prisma.footerItem.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Footer DELETE error:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
