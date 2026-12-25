import { NextResponse, type NextRequest } from 'next/server';
import lgus from '../data/lgus.json';
import services from '../data/services.json';

const ids: Record<string, Set<string>> = {
  lgus: new Set(lgus.map(({ id }) => id)),
  services: new Set(services.map(({ id }) => id)),
};

// These pages stream, so notFound() runs after a 200 has been sent. Checking the id here, before
// rendering starts, lets an unknown one return a real 404. The rewrite goes to a path with no page.
export function proxy(request: NextRequest) {
  const [, section, id] = request.nextUrl.pathname.split('/');
  if (!ids[section]?.has(id))
    return NextResponse.rewrite(new URL('/not-found', request.url));
}

export const config = { matcher: ['/lgus/:id', '/services/:id'] };
