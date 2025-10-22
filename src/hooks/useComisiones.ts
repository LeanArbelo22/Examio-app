import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getComisiones } from "@/services/api/comisiones.api";
import { asignarDivisionAMateria } from "@/services/api/materias.api";

interface CreateComisionPayload {
  IdMateria: number;
  IdDivision: number;
  IdDocente?: number | null; // El docente es opcional
}

export const useCreateComision = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: CreateComisionPayload) => {
      await asignarDivisionAMateria(payload.IdMateria, { IdDivision: payload.IdDivision });
    },
    onSuccess: () => {
      console.log("Comisión creada con éxito (sin docente asignado por ahora)!");
      queryClient.invalidateQueries({ queryKey: ["comisiones"] });
    },
    onError: (error) => {
      console.error("Error al crear la comisión:", error.message);
      alert(`Error: ${error.message}`);
    },
  });
};

export const useGetComisiones = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["comisiones"],
    queryFn: getComisiones,
  });

  return {
    comisiones: data,
    isLoading,
    isError,
  };
};

