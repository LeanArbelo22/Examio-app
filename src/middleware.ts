import { NextResponse, type NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

/* 
  Middleware que gestiona la autenticación y autorización de usuarios. Realiza las siguientes tareas:

  Autenticación: Verifica si el usuario tiene un token de sesión válido.
  Redirección de usuarios no autenticados: Si el usuario no está autenticado y accede a rutas protegidas, lo redirige a /login.
  Redirección de usuarios autenticados: Redirige a usuarios autenticados desde rutas públicas a su ruta específica según su rol.
  Autorización: Impide que un usuario acceda a rutas protegidas que no correspondan a su rol.
*/

const publicPaths = ["/", "/login"];
const protectedPaths = ["/alumno", "/profesor", "/admin"];

function isPublicPath(pathname: string) {
  return publicPaths.includes(pathname);
}

function isProtectedPath(pathname: string) {
  return protectedPaths.some((p) => pathname.startsWith(p));
}

export async function middleware(req: NextRequest) {
  const token = await getToken({ req });
  const { pathname } = req.nextUrl;

  // Usuario NO autenticado
  if (!token) {
    if (isProtectedPath(pathname)) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
    return NextResponse.next();
  }

  // Usuario autenticado
  const userRole = token.role as string;

  // Redirigir si esta en una ruta publica
  if (isPublicPath(pathname)) {
    return NextResponse.redirect(new URL(`/${userRole}`, req.url));
  }

  // Redirigir si accede a ruta protegida de otro rol
  if (isProtectedPath(pathname) && !pathname.startsWith(`/${userRole}`)) {
    return NextResponse.redirect(new URL(`/${userRole}`, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};


