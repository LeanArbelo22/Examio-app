"use client";
import { Button } from "../ui/Button";

// modal que se muestra cuando expira la sesion
// ! IMPORTANTE: FALTA LOGICA PARA EXTENDER LA SESION, DEBERIAN SER DOS BOTONES
export function SessionExpiredModal({ onConfirm }: { onConfirm: () => void }) {
  return (
    <div className='fixed inset-0 flex items-center justify-center backdrop-blur-sm z-50'>
      <div className='bg-white p-8 rounded-xl shadow-lg max-w-md w-full mx-4 border border-gray-200'>
        <div className='text-center'>
          <div className='mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4'>
            <svg
              className='h-8 w-8 text-red-600 animate-pulse'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
              />
            </svg>
          </div>

          <h2 className='text-2xl font-bold text-gray-900 mb-2'>
            Sesión Expirada
          </h2>
          <p className='text-gray-600 mb-6'>
            Por seguridad, tu sesión ha finalizado. Puedes extenderla o volver a
            la pagina principal. Todo lo que hayas realizado seguira cuando
            vuelvas.
          </p>

          <div className='flex gap-2'>
            {/* CAMBIAR ESTILOS E IMPLEMENTAR LOGICA DE EXTENDER SESION */}
            <Button
              onClick={onConfirm}
              className='w-full bg-indigo-600 px-4 py-2 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2'
            >
              Extender sesión
            </Button>
            <Button
              onClick={onConfirm}
              className='w-full bg-indigo-600 px-4 py-2 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2'
            >
              Salir
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
