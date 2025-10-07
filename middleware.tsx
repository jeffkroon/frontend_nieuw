import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  // MIDDLEWARE TEMPORARILY DISABLED FOR TESTING
  // Check if user is authenticated (mock check for now)
  // const userCookie = request.cookies.get("seo-factory-user")

  // Protect dashboard routes
  // if (request.nextUrl.pathname.startsWith("/dashboard")) {
  //   if (!userCookie) {
  //     return NextResponse.redirect(new URL("/", request.url))
  //   }
  // }

  // Redirect authenticated users away from login
  // if (request.nextUrl.pathname === "/" && userCookie) {
  //   return NextResponse.redirect(new URL("/dashboard", request.url))
  // }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
