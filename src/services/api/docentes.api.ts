import { Docente } from "@/types/index";

const API_URL = "http://localhost:55803/api";

export const getDocentes = async (): Promise<Docente[]> => {
  const response = await fetch(`${API_URL}/docentes`);

  if (!response.ok) {
    throw new Error("No se pudieron obtener los docentes");
  }

  return response.json();
};

interface AsignarComisionPayload {
  IdMateriaDivision: number;
}

export const asignarDocenteAComision = async (
  legajoDocente: number,
  payload: AsignarComisionPayload
): Promise<void> => {
  const response = await fetch(`${API_URL}/docentes/${legajoDocente}/asignar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("Error al asignar docente a comisión");
  }
};
