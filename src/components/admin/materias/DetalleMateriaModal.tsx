"use client";

import { useState } from "react";
import { useGetComisionesPorMateria, useGetAlumnosPorMateria } from "@/hooks/useMaterias";
import { ErrorMessage } from "@/components/ui/ErrorMessage";

interface DetalleMateriaModalProps {
  materiaId: number;
}

export const DetalleMateriaModal = ({ materiaId }: DetalleMateriaModalProps) => {
  const [activeTab, setActiveTab] = useState<"comisiones" | "alumnos">("comisiones");

  const { data: comisiones, isLoading: isLoadingComisiones, isError: isErrorComisiones } = useGetComisionesPorMateria(materiaId);
  const { data: alumnos, isLoading: isLoadingAlumnos, isError: isErrorAlumnos } = useGetAlumnosPorMateria(materiaId);

  return (
    <div>
      <div className="mb-4 border-b border-gray-200">
        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
          <button
            onClick={() => setActiveTab("comisiones")}
            className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors duration-150 ease-in-out ${
              activeTab === "comisiones"
                ? "border-indigo-500 text-indigo-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            Comisiones
          </button>
          <button
            onClick={() => setActiveTab("alumnos")}
            className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors duration-150 ease-in-out ${
              activeTab === "alumnos"
                ? "border-indigo-500 text-indigo-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            Alumnos Inscriptos
          </button>
        </nav>
      </div>

      <div>
        {activeTab === "comisiones" && (
          <>
            {isLoadingComisiones ? (
              <p className="text-gray-500">Cargando comisiones...</p>
            ) : isErrorComisiones ? (
              <ErrorMessage message="Error al cargar las comisiones." />
            ) : (
              <div className="space-y-1 divide-y divide-gray-200">
                {comisiones && comisiones.length > 0 ? (
                  comisiones.map((comision) => (
                    <div key={comision.IdComision} className="py-3">
                      <p className="font-semibold text-gray-800">{comision.Division}</p>
                      <p className="text-sm text-gray-600">
                        Docente:{" "}
                        <span className={comision.DocenteAsignado === 'No asignado' ? 'italic text-gray-500' : 'font-medium text-indigo-600'}>
                          {comision.DocenteAsignado}
                        </span>
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 italic py-3">
                    No hay comisiones definidas para esta materia.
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
              <ErrorMessage message="Error al cargar los alumnos." />
            ) : (
              <div className="space-y-1 divide-y divide-gray-200">
                {alumnos && alumnos.length > 0 ? (
                  alumnos.map((alumno) => (
                    <div key={alumno.Matricula} className="py-3">
                      <p className="font-medium text-gray-800">{alumno.NombreAlumno}</p>
                      <p className="text-sm text-gray-500">
                        Matrícula: {alumno.Matricula} | División: {alumno.Division}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 italic py-3">
                    No hay alumnos inscritos en esta materia.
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