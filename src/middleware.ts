import { NextResponse, NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

function middleware(request: NextRequest) {
  const sessionCookie = getSessionCookie(request);

  // THIS IS NOT SECURE!
  // This is just for optimistically redirecting users, not for protecting pages
  if (!sessionCookie) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

const config = {
  matcher: ["/api/(.*)", "/admin/(.*)"],
};

export { middleware, config };
