"use client";

import { Session } from "next-auth";
import { usePathname } from "next/navigation";

// ! VERIFICAR (temporal?)
export function Header({ session }: { session: Session | null }) {
  const pathname = usePathname();

  // oculta el header en /alumno/*
  // ** Deberia hacer uno diferente para el examen, problema: rutas dinamicas
  if (pathname.startsWith("/alumno/") || pathname.startsWith("/admin")) {
    return (
      <div>
        {/*<h1 className='text-2xl font-bold text-gray-900'>
          nombre de la materia?
        </h1>
        <p className='text-sm text-gray-500 mt-1'>otra info?</p> */}
      </div>
    );
  }

  return (
    <div className='mb-6 border-b pb-4'>
      <h1 className='text-2xl font-bold text-gray-900'>
        Hola, {session?.user?.name}
      </h1>
      <p className='text-sm text-gray-500 mt-1'>Rol: {session?.user?.role}</p>
    </div>
  );
}
