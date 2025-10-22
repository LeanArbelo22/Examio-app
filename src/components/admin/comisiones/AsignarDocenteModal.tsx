"use client";

import { useState, useMemo } from "react";
import { useGetDocentes } from "@/hooks/useDocentes";
import { useAssignDocente } from "@/hooks/useDocentes";

interface AsignarDocenteModalProps {
  comisionId: number;
  docenteActualNombre: string;
  onSuccess: () => void;
}

export const AsignarDocenteModal = ({
  comisionId,
  docenteActualNombre,
  onSuccess,
}: AsignarDocenteModalProps) => {
  const [selectedDocenteLegajo, setSelectedDocenteLegajo] =
    useState<string>("");

  const {
    docentes,
    isLoading: isLoadingDocentes,
    isError: isErrorDocentes,
  } = useGetDocentes();

  const { mutate: assignDocente, isPending: isAssigning } = useAssignDocente();

  const opcionesDocentes = useMemo(() => {
    if (!docentes) return [];
    return docentes
      .filter((d) => d.Estado === true)
      .map((docente) => ({
        value: docente.Legajo.toString(),
        label: `${docente.Nombre} ${docente.Apellido}`,
      }));
  }, [docentes]);

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedDocenteLegajo(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDocenteLegajo) {
      alert("Por favor, selecciona un docente.");
      return;
    }

    const payload = {
      Legajo: Number(selectedDocenteLegajo),
      IdMateriaDivision: comisionId,
    };

    assignDocente(payload, {
      onSuccess: () => {
        onSuccess();
      },
    });
  };

  if (isLoadingDocentes) {
    return (
      <p className="p-4 text-center text-gray-500">Cargando docentes...</p>
    );
  }

  if (isErrorDocentes) {
    return (
      <p className="p-4 text-center text-red-600">Error al cargar docentes.</p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <p className="text-sm text-gray-600">
        Docente actual:{" "}
        <span className="font-medium">{docenteActualNombre}</span>
      </p>
      <div>
        <label
          htmlFor="docenteSelect"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Seleccionar Nuevo Docente
        </label>
        <select
          id="docenteSelect"
          value={selectedDocenteLegajo}
          onChange={handleSelectChange}
          className="form-select w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        >
          <option value="">-- Selecciona un docente --</option>
          <option value="NULL">-- Desasignar Docente --</option>
          {opcionesDocentes.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
      <div className="pt-2 flex justify-end">
        <button
          type="submit"
          className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition disabled:opacity-50"
          disabled={isAssigning || !selectedDocenteLegajo}
        >
          {isAssigning ? "Guardando..." : "Asignar Docente"}
        </button>
      </div>
    </form>
  );
};
