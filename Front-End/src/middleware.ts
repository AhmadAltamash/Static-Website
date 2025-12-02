import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Check for authToken cookie (set by auth service)
  const token = request.cookies.get('authToken')?.value;
  const { pathname } = request.nextUrl;

  // Public routes that don't require authentication
  const publicRoutes = [
    '/',
    '/about',
    '/contact',
    '/languages',
    '/login',
    '/register',
    '/forgot-password'
  ];
  
  const isPublicRoute = publicRoutes.some(route => 
    pathname === route || pathname.startsWith(route + '/')
  );

  // Admin routes
  const isAdminRoute = pathname.startsWith('/admin');
  
  // Student routes
  const isStudentRoute = pathname.startsWith('/student');

  // Redirect to login if accessing protected route without token
  if (!token && (isAdminRoute || isStudentRoute)) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Redirect to appropriate dashboard if logged in and accessing auth pages
  if (token && (pathname === '/login' || pathname === '/register')) {
    // Check user roles from cookie
    const userRoles = request.cookies.get('userRoles')?.value || '';
    const isAdmin = userRoles.includes('ADMIN') || userRoles.includes('SUPER_ADMIN');
    
    const redirectUrl = isAdmin ? '/admin/dashboard' : '/student/elearning';
    return NextResponse.redirect(new URL(redirectUrl, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};
