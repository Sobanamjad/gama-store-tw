import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';

export async function POST(request: Request) {
  try {
    const { name, email, password, phone } = await request.json();
    if (!name || !email || !password) {
      return NextResponse.json({ error: '請填寫所有必填欄位' }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: '密碼至少需要6個字元' }, { status: 400 });
    }

    const { prisma } = await import('@/lib/prisma');
    const existing = await prisma.customer.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: '此Email已被註冊' }, { status: 409 });
    }

    const hashed = await bcrypt.hash(password, 12);
    const customer = await prisma.customer.create({
      data: { name, email, password: hashed, phone: phone || null },
    });

    return NextResponse.json({ id: customer.id, name: customer.name, email: customer.email }, { status: 201 });
  } catch (error) {
    console.error('Register error:', error);
    return NextResponse.json({ error: '註冊失敗，請稍後再試' }, { status: 500 });
  }
}
