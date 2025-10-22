import { AdminTable } from "@/components/admin/AdminTable";
import { AdminTableSkeleton } from "@/components/admin/AdminTableSkeleton";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { useGetCarreras } from "@/hooks/useCarreras";
import { Carrera } from "@/types/index";
import { useMemo } from "react";

// columnas de la tabla
const columns = [
  { key: "Nombre", label: "Nombre" },
  { key: "Descripcion", label: "Descripción" },
  { key: "DuracionSemestres", label: "Duración" },
];

interface CarrerasListProps {
  onViewDetails: (carrera: Carrera) => void;
  onEdit: (carrera: Carrera) => void;
  onDelete: (carrera: Carrera) => void;
}

export const CarrerasList = ({ onViewDetails, onEdit, onDelete }: CarrerasListProps) => {
  const { carreras, isLoading, isError } = useGetCarreras();

  const carrerasActivas = useMemo(() => {
    if (!carreras) return [];
    return carreras.filter(carrera => carrera.Estado === true);
  }, [carreras]);

  if (isLoading) {
    return <AdminTableSkeleton columns={columns} />;
  }

  if (isError) {
    return (
      <ErrorMessage message="Error: No se pudo obtener la informacion solicitada" />
    );
  }

  return (
    <AdminTable<Carrera>
      data={carrerasActivas || []}
      columns={columns}
      onDetails={onViewDetails}
      onEdit={onEdit}
      onDelete = {onDelete}
    />
  );
};
