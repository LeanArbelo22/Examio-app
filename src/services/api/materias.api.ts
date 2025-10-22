import { AlumnoMateria, ComisionMateria, Materia } from "@/types/index";

const API_URL = "http://localhost:55803/api";

// peticiones a Materias
export const getMaterias = async (): Promise<Materia[]> => {
  const response = await fetch(`${API_URL}/materias`);

  if (!response.ok) {
    throw new Error("No se pudieron obtener las materias");
  }

  return response.json();
};

// verificar tipo..
type CreateMateriaPayload = Omit<Materia, "Id" | "Estado">;

export const postMateria = async (
  newMateria: CreateMateriaPayload
): Promise<void> => {
  const response = await fetch(`${API_URL}/materias`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newMateria),
  });

  if (!response.ok) {
    //const errorData = await response.json().catch(() => ({ message: "" }));
    throw new Error("Error al crear la materia"); // errorData.message || ...
  }
};

export const updateMateria = async (materiaData: Materia): Promise<void> => {
  const { Id, ...dataToUpdate } = materiaData;
  const response = await fetch(`${API_URL}/materias/${Id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    // SP_Materia_Actualizar solo espera Nombre y Semestre
    body: JSON.stringify({
      Nombre: dataToUpdate.Nombre,
      Semestre: dataToUpdate.Semestre,
    }),
  });

  if (!response.ok) {
    throw new Error("Error al actualizar la materia");
  }
};

export const deleteMateria = async (id: number): Promise<void> => {
  const response = await fetch(`${API_URL}/materias/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Error al eliminar la materia");
  }
};

export const getComisionesPorMateria = async (
  materiaId: number
): Promise<ComisionMateria[]> => {
  const response = await fetch(`${API_URL}/materias/${materiaId}/comisiones`);
  if (!response.ok) {
    throw new Error("No se pudieron obtener las comisiones");
  }
  return response.json();
};

export const getAlumnosPorMateria = async (
  materiaId: number
): Promise<AlumnoMateria[]> => {
  const response = await fetch(`${API_URL}/materias/${materiaId}/alumnos`);
  if (!response.ok) {
    throw new Error("No se pudieron obtener los alumnos");
  }
  return response.json();
};

interface AsignarDivisionPayload {
  IdDivision: number;
}

export const asignarDivisionAMateria = async (
  idMateria: number,
  payload: AsignarDivisionPayload
): Promise<void> => {
  const response = await fetch(`${API_URL}/materias/${idMateria}/division`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("Error al asignar división a materia");
  }
};
