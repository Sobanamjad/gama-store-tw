import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';

export async function GET() {
  try {
    const session = await auth();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const { prisma } = await import('@/lib/prisma');
    const items = await prisma.navigationItem.findMany({ orderBy: { order: 'asc' } });
    return NextResponse.json(items);
  } catch (error) {
    console.error('Nav GET error:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const { label, href, parentId, order } = await request.json();
    const { prisma } = await import('@/lib/prisma');
    const item = await prisma.navigationItem.create({
      data: { label, href: href || null, parentId: parentId || null, order: order || 0 },
    });
    return NextResponse.json(item);
  } catch (error) {
    console.error('Nav POST error:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const session = await auth();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const { id, label, href, parentId, order } = await request.json();
    const { prisma } = await import('@/lib/prisma');
    const item = await prisma.navigationItem.update({
      where: { id },
      data: { label, href: href || null, parentId: parentId || null, order: order || 0 },
    });
    return NextResponse.json(item);
  } catch (error) {
    console.error('Nav PUT error:', error);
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
    await prisma.navigationItem.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Nav DELETE error:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
