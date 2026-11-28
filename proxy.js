import { isAdmin } from './lib/auth.js';

export function proxy(request) {
  if (isAdmin(request.headers.get('authorization'))) return;
  return new Response('Login required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="TaskHire"' },
  });
}

export const config = { matcher: ['/admin/:path*'] };
