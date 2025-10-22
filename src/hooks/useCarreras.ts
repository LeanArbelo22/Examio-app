import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import {
  deleteCarrera,
  getAlumnosInscriptos,
  getCarreras,
  getPlanDeEstudio,
  postCarrera,
  updateCarrera,
} from "@/services/api/carreras.api";
import { MateriaPlan } from "@/types";

export const useGetCarreras = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["carreras"],
    queryFn: getCarreras,
  });

  return {
    carreras: data,
    isLoading,
    isError,
  };
};

export const usePostCarrera = () => {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: postCarrera,
    onSuccess: () => {
      console.log("Carrera creada con exito");
      queryClient.invalidateQueries({ queryKey: ["carreras"] }); // invalida la query para que la tabla se actualice
    },
    onError: (error) => {
      console.error("Error al crear la carrera:", error);
    },
  });

  // devuelve las funciones que usa el componente
  return {
    createCarrera: mutate,
    isCreating: isPending,
  };
};

export const useUpdateCarrera = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateCarrera,
    onSuccess: () => {
      console.log("Carrera actualizada con exito");
      queryClient.invalidateQueries({ queryKey: ["carreras"] });
    },
    onError: (error) => {
      console.error("Error al actualizar:", error);
    },
  });
};

export const useGetPlanDeEstudio = (carreraId: number | null) => {
  const { data, isLoading, isError } = useQuery({
    // incluye el ID para ser unica
    queryKey: ["planDeEstudio", carreraId],

    // ahora necesita el ID
    queryFn: () => getPlanDeEstudio(carreraId!), // El '!' le dice a TS que el valor seguro no es null"

    // la consulta solo se ejecuta si carreraId no es null o undefined.
    enabled: !!carreraId, // convierte un valor a un booleano por ej. null -> false, 5 -> true
  });

  return {
    plan: data,
    isLoadingPlan: isLoading,
    isErrorPlan: isError,
  };
};

export const useDeleteCarrera = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCarrera,
    onSuccess: () => {
      console.log("Carrera eliminada con exito");
      queryClient.invalidateQueries({ queryKey: ["carreras"] });
    },
    onError: (error) => {
      console.error("Error al eliminar la carrera:", error);
    },
  });
};

export const useGetAlumnosInscriptos = (carreraId: number | null) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["alumnosInscriptos", carreraId],

    queryFn: () => getAlumnosInscriptos(carreraId!),

    enabled: !!carreraId,
  });

  return {
    alumnos: data,
    isLoadingAlumnos: isLoading,
    isErrorAlumnos: isError,
  };
};
