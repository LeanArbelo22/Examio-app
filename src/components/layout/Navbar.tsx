"use client";

import Link from "next/link";
import Image from "next/image";
import logo from "@/assets/images/logo.svg";
import { Button } from "../ui/Button";
import { useSession, signOut } from "next-auth/react";
import { usePathname } from "next/navigation";

export function Navbar() {
  const { data: session, status } = useSession(); // informacion de la sesion
  const pathname = usePathname(); // ruta actual

  // si la ruta empieza con "/alumno/examen/*", renderiza un nav oculto (para que en el examen no haya barra de navegacion)
  if (pathname.startsWith("/alumno/")) {
    return <nav className='hidden' />;
  }

  // condiciones para renderizar los botones
  const renderAuthButtons = () => {
    // si esta en la pagina de login el boton no se muestra
    if (pathname === "/login") return null;

    /*
   !! VERIFICAR 
   if (status === "loading") {
      return (
        <nav></nav>
      )
    } */

    // si esta logueado muestra el nombre del usuario y el boton de cerrar sesion
    if (status === "authenticated") {
      return (
        <div className='flex items-center gap-6'>
          <span className='hidden sm:inline text-sm font-medium text-gray-700'>
            {session?.user?.name}
          </span>
          <Button
            onClick={() => signOut({ callbackUrl: "/" })}
            className='bg-red-600 px-4 py-2 text-sm hover:bg-red-700'
          >
            Cerrar sesión
          </Button>
        </div>
      );
    }

    // si no esta logueado y no esta en la pagina de login, muestra el boton de ingresar
    return (
      <Link href='/login'>
        {/* inline-block en class de link? */}
        <Button className='bg-indigo-600 px-4 py-2 text-sm hover:bg-indigo-700'>
          Ingresar
        </Button>
      </Link>
    );
  };

  // componente final: nav con logo (con enlace a '/') + boton segun estado de autenticacion y ruta actual
  return (
    <nav className='border-b border-gray-200 bg-white h-[var(--navbar-height)]'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='flex h-16 items-center justify-between'>
          <Link href='/'>
            <Image src={logo} alt='logo examio' width={215} height={30} />
          </Link>
          <div className='flex items-center gap-4'>{renderAuthButtons()}</div>
        </div>
      </div>
    </nav>
  );
}
