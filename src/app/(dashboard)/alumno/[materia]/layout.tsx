import { Suspense } from "react";

export default function ExamenLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className='bg-gray-50'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8'>
        <Suspense fallback={<div>Cargando contenido...</div>}>
          {children}
        </Suspense>
      </div>
    </div>
  );
}
