import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const isOnAdmin = request.nextUrl.pathname.startsWith('/admin');
  const isOnLogin = request.nextUrl.pathname === '/admin/login';
  const isOnApiAuth = request.nextUrl.pathname.startsWith('/api/auth');

  // Skip middleware for auth API routes
  if (isOnApiAuth) {
    return NextResponse.next();
  }

  // Skip middleware for login page - let NextAuth handle the redirect
  if (isOnLogin) {
    return NextResponse.next();
  }

  // Check for session cookie — NextAuth v5 uses authjs prefix
  const sessionCookie =
    request.cookies.get('authjs.session-token') ||
    request.cookies.get('__Secure-authjs.session-token') ||
    request.cookies.get('next-auth.session-token') ||
    request.cookies.get('__Secure-next-auth.session-token');
  const isLoggedIn = !!sessionCookie;

  // Redirect to login if trying to access admin pages without being logged in
  if (isOnAdmin && !isLoggedIn) {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
  runtime: 'nodejs',
};
