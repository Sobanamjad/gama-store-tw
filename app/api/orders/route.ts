import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import { cookies } from 'next/headers';

const SECRET = new TextEncoder().encode(process.env.AUTH_SECRET || 'fallback-secret');

async function getCustomerId(): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('customer_token')?.value;
    if (!token) return null;
    const { payload } = await jwtVerify(token, SECRET);
    return payload.id as string;
  } catch { return null; }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { guestName, guestEmail, guestPhone, address, note, items } = body;

    if (!items?.length) {
      return NextResponse.json({ error: '購物車是空的' }, { status: 400 });
    }
    if (!guestName || !guestEmail) {
      return NextResponse.json({ error: '請填寫姓名和Email' }, { status: 400 });
    }

    const customerId = await getCustomerId();
    const total = items.reduce((s: number, i: { price: number; quantity: number }) => s + i.price * i.quantity, 0);

    const { prisma } = await import('@/lib/prisma');
    const order = await prisma.order.create({
      data: {
        customerId: customerId || null,
        guestName,
        guestEmail,
        guestPhone: guestPhone || null,
        address: address || null,
        note: note || null,
        total,
        status: 'pending',
        items: {
          create: items.map((item: { productId?: string; name: string; image: string; price: number; quantity: number }) => ({
            productId: item.productId || null,
            name: item.name,
            image: item.image,
            price: item.price,
            quantity: item.quantity,
          })),
        },
      },
      include: { items: true },
    });

    return NextResponse.json({ orderId: order.id, total: order.total }, { status: 201 });
  } catch (error) {
    console.error('Order error:', error);
    return NextResponse.json({ error: '訂單建立失敗' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const customerId = await getCustomerId();
    if (!customerId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { prisma } = await import('@/lib/prisma');
    const orders = await prisma.order.findMany({
      where: { customerId },
      include: { items: true },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(orders);
  } catch (error) {
    console.error('Orders GET error:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
