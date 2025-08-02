import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const path = request.nextUrl.pathname;

  // Protected routes
  if (['/dashboard', '/profile'].includes(path)) {
    if (!token) {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  // Public routes that should not be accessible when logged in
  if (['/', '/login', '/signup', '/otp'].includes(path)) {
    if (token) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/login', '/signup', '/otp', '/dashboard', '/profile'],
};