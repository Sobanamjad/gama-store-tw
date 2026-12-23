import { auth } from '@/lib/auth';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Skip auth API and login page
  if (
    pathname.startsWith('/api/auth') ||
    pathname === '/admin/login'
  ) {
    return NextResponse.next();
  }

  // Protect all /admin/* routes with real JWT verification
  if (pathname.startsWith('/admin')) {
    const session = await auth();
    if (!session) {
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
  runtime: 'nodejs',
};
