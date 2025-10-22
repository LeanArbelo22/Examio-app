"use client";

import { AdminForm, Field } from "@/components/forms/AdminForm";
import { usePostCarrera, useUpdateCarrera } from "@/hooks/useCarreras"; // <-- Importamos el nuevo hook
import { Carrera } from "@/types/index";

const carreraFields: Field[] = [
  { name: "Nombre", label: "Nombre de la Carrera", type: "text" },
  { name: "Descripcion", label: "Descripción", type: "text" },
  {
    name: "DuracionSemestres",
    label: "Duración (en semestres)",
    type: "number",
  },
];

interface CarrerasFormProps {
  carreraAEditar?: Carrera | null;
  onFinish: () => void;
}

export const CarrerasForm = ({
  carreraAEditar,
  onFinish,
}: CarrerasFormProps) => {
  const isEditMode = !!carreraAEditar; // determina si es agregar o editar

  const { createCarrera, isCreating } = usePostCarrera();
  const { mutate: updateCarrera, isPending: isUpdating } = useUpdateCarrera();

  const handleSubmit = (data: Record<string, any>) => {
    if (isEditMode) {
      // EDICION
      const carreraParaApi = {
        Id: carreraAEditar.Id, // el ID debe estar para la URL
        Nombre: data.Nombre,
        Descripcion: data.Descripcion,
        DuracionSemestres: Number(data.DuracionSemestres),
      };

      updateCarrera(carreraParaApi, {
        onSuccess: () => onFinish(),
      });
    } else {
      // CREACION
      const newCarrera = {
        Nombre: data.Nombre,
        Descripcion: data.Descripcion,
        DuracionSemestres: Number(data.DuracionSemestres),
      };
      createCarrera(newCarrera, {
        onSuccess: () => onFinish(),
      });
    }
  };

  return (
    <AdminForm
      title={isEditMode ? "Editar Carrera" : "Agregar Nueva Carrera"}
      fields={carreraFields}
      onSubmit={handleSubmit}
      initialData={carreraAEditar}
      submitLabel={
        isCreating || isUpdating ? "Guardando..." : "Guardar Cambios"
      }
    />
  );
};
