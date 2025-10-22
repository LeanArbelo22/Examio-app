import { useQuery } from "@tanstack/react-query";
import { getDivisiones } from "@/services/api/divisiones.api";

export const useGetDivisiones = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["divisiones"],
    queryFn: getDivisiones,
  });

  return {
    divisiones: data,
    isLoading,
    isError,
  };
};
