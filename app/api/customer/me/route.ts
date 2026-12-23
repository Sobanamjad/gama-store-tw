import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import { cookies } from 'next/headers';

const SECRET = new TextEncoder().encode(process.env.AUTH_SECRET || 'fallback-secret');

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('customer_token')?.value;
    if (!token) return NextResponse.json(null);

    const { payload } = await jwtVerify(token, SECRET);
    return NextResponse.json({ id: payload.id, name: payload.name, email: payload.email });
  } catch {
    return NextResponse.json(null);
  }
}
