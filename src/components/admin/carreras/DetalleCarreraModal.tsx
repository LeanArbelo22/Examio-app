"use client";

import { useState } from "react";
import {
  useGetAlumnosInscriptos,
  useGetPlanDeEstudio,
} from "@/hooks/useCarreras";
import { ErrorMessage } from "@/components/ui/ErrorMessage";

interface DetalleCarreraModalProps {
  carreraId: number;
}

export const DetalleCarreraModal = ({
  carreraId,
}: DetalleCarreraModalProps) => {
  // estado para controlar la pestaña activa
  const [activeTab, setActiveTab] = useState<"plan" | "alumnos">("plan");

  // hook para obtener el plan de estudio
  const { plan, isLoadingPlan, isErrorPlan } = useGetPlanDeEstudio(carreraId);

  // hook para obtener los alumnos
  const { alumnos, isLoadingAlumnos, isErrorAlumnos } = useGetAlumnosInscriptos(carreraId);
  
  return (
    <div>
      <div className="mb-4 border-b border-gray-200">
        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
          <button
            onClick={() => setActiveTab("plan")}
            className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors duration-150 ease-in-out
                        ${
                          activeTab === "plan"
                            ? "border-indigo-500 text-indigo-600"
                            : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                        }`}
          >
            Plan de Estudio
          </button>
          <button
            onClick={() => setActiveTab("alumnos")}
            className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors duration-150 ease-in-out
                        ${
                          activeTab === "alumnos"
                            ? "border-indigo-500 text-indigo-600"
                            : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                        }`}
          >
            Alumnos Matriculados
          </button>
        </nav>
      </div>

      {/* condicional basado en la pestaña activa */}
      <div>
        {activeTab === "plan" && (
          <>
            {isLoadingPlan ? (
              <p className="text-gray-500">Cargando plan de estudio...</p>
            ) : isErrorPlan ? (
              <ErrorMessage message="Error al cargar el plan de estudio." />
            ) : (
              // Plan de Estudio
              <div className="space-y-1 divide-y divide-gray-200">
                {plan && plan.length > 0 ? (
                  plan.map((materia, index) => (
                    <div key={index} className="py-3">
                      <h4 className="font-semibold text-gray-800">
                        {materia.NombreMateria}
                      </h4>
                      <p className="text-sm text-gray-600">
                        Semestre: {materia.NroSemestre}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 italic py-3">
                    No hay materias registradas para esta carrera.
                  </p>
                )}
              </div>
            )}
          </>
        )}

        {activeTab === "alumnos" && (
          <>
            {isLoadingAlumnos ? (
              <p className="text-gray-500">Cargando alumnos...</p>
            ) : isErrorAlumnos ? (
              <ErrorMessage message="Error al cargar los alumnos inscritos." />
            ) : (
              // lista de Alumnos
              <div className="space-y-1 divide-y divide-gray-200">
                {alumnos && alumnos.length > 0 ? (
                  alumnos.map((alumno) => (
                    <div key={alumno.Matricula} className="py-3">
                      <p className="font-medium text-gray-800">{alumno.NombreAlumno}</p>
                      <p className="text-sm text-gray-500">
                        Matrícula: {alumno.Matricula}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 italic py-3">
                    No hay alumnos matriculados en esta carrera.
                  </p>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
