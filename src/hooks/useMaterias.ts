import {
  deleteMateria,
  getAlumnosPorMateria,
  getComisionesPorMateria,
  getMaterias,
  postMateria,
  updateMateria,
} from "@/services/api/materias.api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useGetMaterias = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["materias"],
    queryFn: getMaterias,
  });

  return {
    materias: data,
    isLoading,
    isError,
  };
};

export const useCreateMateria = () => {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: postMateria,
    onSuccess: () => {
      console.log("Materia creada con exito");
      queryClient.invalidateQueries({ queryKey: ["materias"] });
    },
    onError: (error) => {
      console.error("Error al crear la materia:", error.message);
      //alert(`Error: ${error.message}`);
    },
  });

  return {
    createMateria: mutate,
    isCreating: isPending,
  };
};

export const useUpdateMateria = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateMateria,
    onSuccess: () => {
      console.log("Materia actualizada con éxito!");
      queryClient.invalidateQueries({ queryKey: ["materias"] });
    },
    onError: (error) => {
      console.error("Error al actualizar la materia:", error.message);
    },
  });
};

export const useDeleteMateria = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteMateria,
    onSuccess: () => {
      console.log("Materia eliminada con exito");
      queryClient.invalidateQueries({ queryKey: ["materias"] });
    },
    onError: (error) => {
      console.error("Error al eliminar la materia:", error.message);
      alert(`Error: ${error.message}`);
    },
  });
};

export const useGetComisionesPorMateria = (materiaId: number | null) => {
  return useQuery({
    queryKey: ["comisionesMateria", materiaId],
    queryFn: () => getComisionesPorMateria(materiaId!),
    enabled: !!materiaId,
  });
};

export const useGetAlumnosPorMateria = (materiaId: number | null) => {
  return useQuery({
    queryKey: ["alumnosMateria", materiaId],
    queryFn: () => getAlumnosPorMateria(materiaId!),
    enabled: !!materiaId,
  });
};


