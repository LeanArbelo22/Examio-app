import { Division } from "@/types/index";

const API_URL = "http://localhost:55803/api";

export const getDivisiones = async (): Promise<Division[]> => {
  const response = await fetch(`${API_URL}/divisiones`);

  if (!response.ok) {
    throw new Error("No se pudieron obtener las divisiones");
  }

  return response.json();
};