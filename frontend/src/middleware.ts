import { NextRequest, NextResponse } from "next/server";

export async function middleware(req: NextRequest) {
    const url = req.nextUrl.clone();
  
    // Skip public routes
    if (url.pathname.startsWith('/login') || url.pathname === '/') {
      return NextResponse.next();
    }
  
    const response = await fetch('http://localhost:3001/auth/validate', {
      headers: {
        Cookie: req.headers.get('cookie') || '',
      },
    });
  
    if (!response.ok) {
      url.pathname = '/login';
      return NextResponse.redirect(url);
    }
  
    const { role } = await response.json();
  
    if (url.pathname.startsWith('/dashboard') && role !== 'DOCTOR') {
      url.pathname = '/unauthorized';
      return NextResponse.redirect(url);
    }
  
    if (url.pathname.startsWith('/user') && role !== 'PATIENT') {
      url.pathname = '/unauthorized';
      return NextResponse.redirect(url);
    }
  
    return NextResponse.next();
  }

export const config = {
  matcher: ['/dashboard/:path*', '/user/:path*'], 
};
