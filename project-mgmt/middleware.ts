import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { isAiTaskBoardOnlyVariant } from '@/lib/app-variant';

const PUBLIC_PATHS = ['/login', '/reset-password', '/forbidden'];

export function middleware(request: NextRequest) {
  const startedAt = Date.now();
  const { pathname } = request.nextUrl;
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  const isBoardOnlyVariant = isAiTaskBoardOnlyVariant(host);

  if (isBoardOnlyVariant) {
    if (
      pathname.startsWith('/_next') ||
      pathname.startsWith('/favicon') ||
      pathname.startsWith('/public') ||
      pathname.match(/\.(svg|png|jpg|jpeg|gif|webp|ico|css|js)$/)
    ) {
      return NextResponse.next();
    }

    if (pathname === '/') {
      return NextResponse.redirect(new URL('/ai-task-board', request.url));
    }

    if (pathname === '/ai-task-board') {
      return NextResponse.next();
    }

    return NextResponse.redirect(new URL('/ai-task-board', request.url));
  }

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/favicon') ||
    pathname.startsWith('/public') ||
    pathname.match(/\.(svg|png|jpg|jpeg|gif|webp|ico|css|js)$/)
  ) {
    return NextResponse.next();
  }

  const shouldTrace = pathname === '/' || pathname.startsWith('/vendors');

  if (PUBLIC_PATHS.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  const session = request.cookies.get('projectflow_session')?.value;
  if (!session) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('next', pathname);
    if (shouldTrace) {
      console.log('[middleware-root-trace]', JSON.stringify({ pathname, hasSession: false, action: 'redirect-login', host: request.headers.get('host'), forwardedHost: request.headers.get('x-forwarded-host'), forwardedProto: request.headers.get('x-forwarded-proto'), totalMs: Date.now() - startedAt }));
    }
    return NextResponse.redirect(loginUrl);
  }

  if (shouldTrace) {
    console.log('[middleware-root-trace]', JSON.stringify({ pathname, hasSession: true, action: 'next', host: request.headers.get('host'), forwardedHost: request.headers.get('x-forwarded-host'), forwardedProto: request.headers.get('x-forwarded-proto'), totalMs: Date.now() - startedAt }));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
