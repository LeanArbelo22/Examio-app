import { AlumnoInscripto, Carrera, MateriaPlan } from "@/types/index";

const API_URL = "http://localhost:55803/api"; // deberia ir en .env o similar

//aca se hacen todas las peticiones a la api Carreras
export const getCarreras = async (): Promise<Carrera[]> => {
  const response = await fetch(`${API_URL}/carreras`);

  if (!response.ok) {
    throw new Error("No se pudieron obtener las carreras");
  }

  return response.json();
};

// verificar
type CreateCarreraPayload = Omit<Carrera, "Id" | "Estado">;

export const postCarrera = async (
  newCarrera: CreateCarreraPayload
): Promise<void> => {
  const response = await fetch(`${API_URL}/carreras`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    // objeto formateado
    body: JSON.stringify(newCarrera),
  });

  if (!response.ok) {
    throw new Error("Error al crear la carrera");
  }
};

export const updateCarrera = async (carreraData: Carrera): Promise<void> => {
  const { Id, ...dataToUpdate } = carreraData;
  const response = await fetch(`${API_URL}/carreras/${Id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dataToUpdate),
  });

  if (!response.ok) {
    throw new Error("Error al actualizar la carrera");
  }
};

export const deleteCarrera = async (id: number): Promise<void> => {
  const response = await fetch(`${API_URL}/carreras/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Error al eliminar la carrera");
  }
};

export const getPlanDeEstudio = async (
  carreraId: number
): Promise<MateriaPlan[]> => {
  // recibe el ID de la carrera
  const response = await fetch(`${API_URL}/carreras/${carreraId}/plan`);

  if (!response.ok) {
    throw new Error("No se pudo obtener el plan de estudio");
  }

  return response.json();
};

export const getAlumnosInscriptos = async (
  carreraId: number
): Promise<AlumnoInscripto[]> => {
  const response = await fetch(`${API_URL}/carreras/${carreraId}/alumnos`);

  if (!response.ok) {
    throw new Error("No se pudieron obtener los alumnos inscritos");
  }

  return response.json();
};
