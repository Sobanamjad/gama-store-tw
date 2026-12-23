import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const { prisma } = await import('@/lib/prisma');
    const items = await prisma.footerItem.findMany({
      orderBy: [{ column: 'asc' }, { order: 'asc' }],
    });
    return NextResponse.json(items);
  } catch (error) {
    console.error('Footer public GET error:', error);
    return NextResponse.json([], { status: 200 });
  }
}
