import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtDecode } from "jwt-decode";

type JWTPayload = {
  sub: string;
  iat: number;
  exp: number;
};

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isAnonymous = request.cookies.get("isAnonymous")?.value === "true";

  // if (pathname.startsWith("/login")) {
  //   return NextResponse.next();
  // }
  if (pathname.startsWith("/anonymous") && !isAnonymous) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  if (!pathname.startsWith("/anonymous") && isAnonymous) {
    return NextResponse.redirect(new URL("/anonymous", request.url));
  }
  // const token = request.cookies.get("token")?.value;
  // if (!token) {
  // return NextResponse.redirect(new URL("/login", request.url));
  // }
  // try {
  //   const decodedToken = jwtDecode<JWTPayload>(token);
  //   if (decodedToken.exp * 1000 < Date.now()) {
  //     const response = NextResponse.redirect(new URL("/login", request.url));
  //     response.cookies.delete("token");
  //     return response;
  //   }
  // } catch (error) {
  //   return NextResponse.redirect(new URL("/login", request.url));
  // }

  return NextResponse.next();
}
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|public).*)"],
};
