import { AdminTable } from "@/components/admin/AdminTable";
import { AdminTableSkeleton } from "@/components/admin/AdminTableSkeleton";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { useGetCarreras } from "@/hooks/useCarreras";
import { useGetMaterias } from "@/hooks/useMaterias";
import { Materia } from "@/types/index";
import { useMemo } from "react";

interface MateriasListProps {
  onViewDetails: (materia: Materia) => void;
  onEdit: (materia: Materia) => void;
  onDelete: (materia: Materia) => void;
}

export const MateriasList = ({
  onViewDetails,
  onEdit,
  onDelete,
}: MateriasListProps) => {
  const {
    materias,
    isLoading: isLoadingMaterias,
    isError: isErrorMaterias,
  } = useGetMaterias();
  const {
    carreras,
    isLoading: isLoadingCarreras,
    isError: isErrorCarreras,
  } = useGetCarreras();

  const carrerasMap = useMemo(() => {
    if (!carreras) return {};
    return carreras.reduce((map, carrera) => {
      map[carrera.Id] = carrera.Nombre;
      return map;
    }, {} as Record<number, string>);
  }, [carreras]);

  const isLoading = isLoadingMaterias || isLoadingCarreras;
  const isError = isErrorMaterias || isErrorCarreras;

  const materiasParaTabla = useMemo(() => {
    if (isLoading || !materias || !carreras) return [];

    const materiasActivas = materias.filter(
      (materia) => materia.Estado === true
    );

    const materiasConNombreCarrera = materiasActivas.map((materia) => ({
      ...materia,
      NombreCarrera: carrerasMap[materia.IdCarrera] || "Desconocida",
    }));

    // ordena por idCarrera y luego por nro de semestre (deberia hacerlo en la consulta de la bd)
    return materiasConNombreCarrera.sort((a, b) => {
      const carreraDiff = a.IdCarrera - b.IdCarrera;
      return carreraDiff || a.Semestre - b.Semestre;
    });
  }, [materias, carreras, carrerasMap, isLoading]);

  const columns = [
    { key: "Nombre", label: "Nombre" },
    { key: "Semestre", label: "Semestre" },
    { key: "NombreCarrera", label: "Carrera" },
  ];

  if (isLoading) {
    return <AdminTableSkeleton columns={columns} />;
  }

  if (isError) {
    return (
      <ErrorMessage message="Error: No se pudo obtener la información solicitada" />
    );
  }

  type MateriaParaTabla = Materia & { NombreCarrera: string };

  return (
    <AdminTable<MateriaParaTabla>
      data={materiasParaTabla || []}
      columns={columns}
      onDetails={onViewDetails}
      onEdit={onEdit}
      onDelete={onDelete}
    />
  );
};
