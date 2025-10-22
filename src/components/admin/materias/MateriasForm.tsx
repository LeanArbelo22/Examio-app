"use client";

import { AdminForm, Field } from "@/components/forms/AdminForm";
import { useCreateMateria, useUpdateMateria } from "@/hooks/useMaterias"; // Hook para POST
import { useGetCarreras } from "@/hooks/useCarreras"; // Hook para GET Carreras
import { Materia } from "@/types/index";
import { useMemo } from "react";

// tipo de dato que necesita el SP_Materia_Crear
type CreateMateriaPayload = Omit<Materia, "Id" | "Estado">;

interface MateriasFormProps {
  materiaAEditar?: Materia | null;
  onFinish: () => void;
}

export const MateriasForm = ({
  materiaAEditar,
  onFinish,
}: MateriasFormProps) => {
  const isEditMode = !!materiaAEditar; // para saber si viene de editar o agregar

  // hook de update
  const { mutate: updateMateria, isPending: isUpdating } = useUpdateMateria();

  // lista de carreras para el select
  const { carreras, isLoading: isLoadingCarreras } = useGetCarreras();

  // hook de mutacion para crear
  const { createMateria, isCreating } = useCreateMateria();

  // opciones para el select
  const opcionesCarreras = useMemo(() => {
    if (!carreras) return [];
    return carreras
      .filter((c) => c.Estado)
      .map((carrera) => ({
        value: carrera.Id.toString(),
        label: carrera.Nombre,
      }));
  }, [carreras]);

  console.log(opcionesCarreras);
  // campos del formulario
  const materiaFields: Field[] = [
    { name: "Nombre", label: "Nombre de la Materia", type: "text" },
    { name: "Semestre", label: "Semestre", type: "number" },
    {
      name: "IdCarrera",
      label: "Carrera",
      type: "select",
      options: opcionesCarreras,
      disabled: isEditMode,
    },
  ];

  const handleSubmit = (data: Record<string, any>) => {
    if (isEditMode) {
      // Si esta editando
      const materiaActualizada: Materia = {
        Id: materiaAEditar.Id,
        Nombre: data.Nombre,
        Semestre: Number(data.Semestre),
        IdCarrera: Number(data.IdCarrera), // El SP no lo usa, pero la clase si
        Estado: materiaAEditar.Estado, // Mantiene el estado original
      };
      updateMateria(materiaActualizada, {
        onSuccess: () => onFinish(),
      });
    } else {
      // para post
      const newMateria: CreateMateriaPayload = {
        Nombre: data.Nombre,
        Semestre: Number(data.Semestre),
        IdCarrera: Number(data.IdCarrera),
      };
      createMateria(newMateria, {
        onSuccess: () => onFinish(),
      });
    }
  };

  if (isLoadingCarreras) {
    return <p className="text-center p-4">Cargando opciones de carrera...</p>;
  }

  return (
    <AdminForm
      title="Agregar Nueva Materia"
      fields={materiaFields}
      onSubmit={handleSubmit}
      initialData={materiaAEditar}
      submitLabel={
        isCreating || isUpdating ? "Guardando..." : "Guardar Cambios"
      }
    />
  );
};
