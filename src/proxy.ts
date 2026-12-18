
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );

          supabaseResponse = NextResponse.next({
            request,
          });

          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );

          Object.entries(headers).forEach(([key, value]) =>
            supabaseResponse.headers.set(key, value)
          );
        },
      },
    }
  );

const { data, error } = await supabase.auth.getClaims();

const claims = data?.claims;

const isLoggedIn = !error && !!claims;
const isLoginPage = request.nextUrl.pathname.startsWith("/login");
const isApiRoute = request.nextUrl.pathname.startsWith("/api/");

if (!isLoggedIn && !isLoginPage && !isApiRoute) {
  return NextResponse.redirect(new URL("/login", request.url));
}

if (isLoggedIn && isLoginPage) {
  return NextResponse.redirect(new URL("/", request.url));
}
  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
