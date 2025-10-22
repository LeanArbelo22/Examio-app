"use client";

import { useState, useMemo } from "react";
import { AdminForm, Field } from "@/components/forms/AdminForm";
import { useGetCarreras } from "@/hooks/useCarreras";
import { useGetDivisiones } from "@/hooks/useDivisiones";
import { useGetMaterias } from "@/hooks/useMaterias";
import { useCreateComision } from "@/hooks/useComisiones";
import { Division } from "@/types";
import { asignarDivisionAMateria } from "@/services/api/materias.api";

interface ComisionesFormProps {
  onFinish: () => void;
}

export const ComisionesForm = ({ onFinish }: ComisionesFormProps) => {
  const [selectedCarreraId, setSelectedCarreraId] = useState<number | null>(
    null
  );

  const { carreras, isLoading: isLoadingCarreras } = useGetCarreras();
  const { divisiones, isLoading: isLoadingDivisiones } = useGetDivisiones();
  const { materias, isLoading: isLoadingMaterias } = useGetMaterias();
  const { mutate: createComision, isPending: isCreating } = useCreateComision();

  const opcionesCarreras = useMemo(() => {
    if (!carreras) return [];
    return carreras
      .filter((c) => c.Estado)
      .map((c) => ({ value: c.Id.toString(), label: c.Nombre }));
  }, [carreras]);

  const opcionesDivisiones = useMemo(() => {
    if (!divisiones) return [];
    return divisiones.map((d) => ({
      value: d.Id.toString(),
      label: d.Descripcion,
    }));
  }, [divisiones]);

  const opcionesMaterias = useMemo(() => {
    if (!selectedCarreraId || !materias) return [];

    return materias
      .filter(
        (materia) =>
          materia.IdCarrera === selectedCarreraId && materia.Estado === true
      )
      .map((materia) => ({
        value: materia.Id.toString(),
        label: materia.Nombre,
      }));
  }, [materias, selectedCarreraId]);

  const comisionFields: Field[] = [
    {
      name: "IdCarrera",
      label: "Carrera",
      type: "select",
      options: opcionesCarreras,
    },
    {
      name: "IdMateria",
      label: "Materia",
      type: "select",
      options: opcionesMaterias,
      disabled: !selectedCarreraId || isLoadingMaterias,
    },
    {
      name: "IdDivision",
      label: "División",
      type: "select",
      options: opcionesDivisiones,
    },
  ];

  const handleSubmit = async (data: Record<string, any>) => {
    if (!data.IdMateria || !data.IdDivision) {
      alert("selecciona Materia y Division");
      return;
    }

    const idMateriaSeleccionada = Number(data.IdMateria);
    const idDivisionSeleccionada = Number(data.IdDivision);

    const divisionSeleccionada = divisiones?.find(
      (d) => d.Id === idDivisionSeleccionada
    );

    if (!divisionSeleccionada) {
      alert("Error: No se encontró la división seleccionada.");
      return;
    }

    const divisionPayload: Division = {
      Id: divisionSeleccionada.Id,
      Descripcion: divisionSeleccionada.Descripcion,
    };

    console.log("Enviando payload para crear comisión:", divisionPayload);

    await asignarDivisionAMateria(idMateriaSeleccionada, divisionPayload); // revisar tipos
  };

  const handleCarreraChange = (name: string, value: string) => {
    if (name === "IdCarrera") {
      const newCarreraId = value ? Number(value) : null;
      setSelectedCarreraId(newCarreraId);
      // Limpiar sleeccion de materia al cambiar carrera
    }
  };

  const isLoading =
    isLoadingCarreras || isLoadingDivisiones || isLoadingMaterias;
  if (isLoading) {
    return <p className="text-center p-4">Cargando opciones...</p>;
  }

  // const isError = isErrorCarreras || isErrorDivisiones || isErrorDocentes || isErrorMaterias;
  // if (isError) { return <ErrorMessage ... />; }

  return (
    <AdminForm
      title="Agregar Nueva Comisión"
      fields={comisionFields}
      onSubmit={handleSubmit}
      onFieldChange={handleCarreraChange}
      submitLabel={isCreating ? "Guardando..." : "Guardar Comisión"}
    />
  );
};
