import { Comision } from "@/types/index";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { asignarDivisionAMateria } from "@/services/api/materias.api";

const API_URL = "http://localhost:55803/api";

export const getComisiones = async (): Promise<Comision[]> => {
  const response = await fetch(`${API_URL}/comisiones`); // Llama al endpoint GET /api/comisiones

  if (!response.ok) {
    throw new Error("No se pudieron obtener las comisiones");
  }

  return response.json();
};