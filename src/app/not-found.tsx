"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { useState, useEffect } from "react";

export default function NotFound() {
  const [errorId, setErrorId] = useState("");

  useEffect(() => {
    setErrorId(Math.random().toString(36).slice(2, 11).toUpperCase());
  }, []);

  return (
    <div className='max-screen-height bg-gradient-to-br from-gray-50 to-indigo-50 flex items-center'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center'>
        <div className='inline-block text-8xl mb-8'>🚀</div>
        <h1 className='text-9xl font-bold text-indigo-600 mb-4'>404</h1>
        <p className='text-2xl text-gray-600 mb-8'>
          ¡Houston, tenemos un problema!
          <br />
          La página que buscas se perdió en el espacio...
        </p>

        {/* Botón de acción */}
        <div className='mt-10'>
          <Link href='/' className='mt-10 inline-flex items-center'>
            <Button className='rounded-lg bg-indigo-600 px-6 py-3 text-lg hover:bg-indigo-700'>
              Volver a la Tierra <span className='ml-2 text-xl'>🌍</span>
            </Button>
          </Link>
        </div>
        <p className='mt-12 text-sm text-gray-400'>
          Error ID: EXAM-404-{errorId}
        </p>
      </div>
    </div>
  );
}
