"use client";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { use } from "react";
// import { Clock } from "lucide-react"; no instalado

// !! REVISAR - REFACTORIZAR
export default function ExamStartPage({
  params,
}: {
  params: Promise<{ materia: string; idExamen: string }>;
}) {
  const router = useRouter();
  const { materia, idExamen } = use(params);

  const handleStartExam = () => {
    // Lógica para iniciar el examen (temporizador, redireccion a primer pregunta, etc)
    console.log("Iniciar examen...");
    router.push(`/alumno/${materia}/${idExamen}/1`);
  };

  // Datos de ejemplo (deben venir de la API)
  const examData = {
    id: "12345",
    fechaVto: "10/04/2025 23:59:59",
    carrera: "Ingeniería en Sistemas",
    catedra: "Comisión A",
    materia: "Matemáticas II",
    examen: "Examen Parcial N°1",
    tiempoMinutos: 90,
    instrucciones: `Al comenzar ingresaras en modo pantalla completa y no podrás salir hasta finalizar. Cualquier intento de fraude anulará el examen. Una vez presionado el botón "Comenzar Examen", comenzara el temporizador y no podrás volver atrás.`,
  };

  return (
    <div className='w-full bg-gray-50'>
      {/* Contenedor Principal - Más Ancho */}
      <div className='max-w-screen-2xl mx-auto p-6'>
        {/* Sección Superior - Ahora Responsive */}
        <div className='flex flex-col md:flex-row justify-between items-start gap-4 mb-8'>
          {/* Título (Izquierda) */}
          <div className='w-full md:w-1/2'>
            <h1 className='text-xl md:text-2xl font-bold text-gray-900'>
              {examData.carrera} / {examData.catedra}
            </h1>
            <h2 className='text-lg md:text-xl text-gray-700'>
              {examData.materia} • {examData.examen}
            </h2>
            <p className='text-sm text-gray-500 mt-2'>
              Fecha de vencimiento: {examData.fechaVto}
            </p>
          </div>

          {/* Temporizador (Derecha) - Se mantiene igual */}
          <div className='flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm w-full md:w-auto justify-center'>
            {/* <Clock className='h-5 w-5 text-indigo-600' /> */}
            <span className='font-mono text-lg text-gray-800'>
              {examData.tiempoMinutos}:00
            </span>
          </div>
        </div>

        <div className='flex flex-col lg:flex-row gap-4 lg:gap-8'>
          {/* Columna Izquierda (full-width en móvil, 70% en desktop) */}
          <div className='w-full lg:w-3/4 bg-white p-6 rounded-lg shadow-sm flex flex-col gap-4'>
            <h3 className='text-lg font-semibold mb-4'>📝 Instrucciones</h3>
            <p className='text-gray-700 mb-6'>{examData.instrucciones}</p>
            <div className='flex gap-3 w-full'>
              <Button
                onClick={handleStartExam}
                className='flex-1 py-4 bg-emerald-500 hover:bg-emerald-600 text-lg'
              >
                Comenzar Examen
              </Button>
              <Link href='/alumno/examenes' className='flex-1'>
                <Button
                  className='w-full py-4 bg-gradient-to-r from-red-500 to-red-400 hover:from-red-600 hover:to-red-500 text-lg'
                  onClick={() => (window.location.href = "/alumno/examenes")}
                >
                  Volver a tus exámenes
                </Button>
              </Link>
            </div>
          </div>

          {/* Columna Derecha (full-width en móvil, 30% en desktop) */}
          <div className='w-full lg:w-1/4 bg-white p-6 rounded-lg shadow-sm'>
            <h3 className='text-lg font-semibold mb-4'>ℹ️ Recursos</h3>
            <p className='text-gray-500'>
              Espacio para fórmulas o ayudas visuales
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
