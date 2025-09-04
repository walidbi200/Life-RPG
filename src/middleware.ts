import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  // Middleware disabled for single-user mode. No authentication required.
  return res
}

export const config = {
  matcher: []
}
