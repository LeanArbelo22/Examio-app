import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getDocentes } from "@/services/api/docentes.api";
import { asignarDocenteAComision } from "@/services/api/docentes.api";

export const useGetDocentes = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["docentes"],
    queryFn: getDocentes,
  });

  return {
    docentes: data,
    isLoading,
    isError,
  };
};

interface AssignDocentePayload {
  Legajo: number;
  IdMateriaDivision: number;
}

export const useAssignDocente = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: AssignDocentePayload) =>
      asignarDocenteAComision(payload.Legajo, {
        IdMateriaDivision: payload.IdMateriaDivision,
      }),

    onSuccess: () => {
      console.log("Docente asignado con éxito!");
      queryClient.invalidateQueries({ queryKey: ["comisiones"] });
    },
    onError: (error) => {
      console.error("Error al asignar docente:", error.message);
      alert(`Error: ${error.message}`);
    },
  });
};
