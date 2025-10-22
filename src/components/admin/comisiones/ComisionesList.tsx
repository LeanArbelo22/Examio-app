"use client";

import { AdminTable } from "@/components/admin/AdminTable";
import { AdminTableSkeleton } from "@/components/admin/AdminTableSkeleton";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { useGetComisiones } from "@/hooks/useComisiones";
import { Comision } from "@/types/index";
import { useMemo } from "react";

const columns = [
  { key: "Materia", label: "Materia" },
  { key: "Division", label: "División" },
  { key: "DocenteAsignado", label: "Docente Asignado" },
];

interface ComisionesListProps {
  onEditDocente: (comision: Comision) => void;
}

export const ComisionesList = ({ onEditDocente }: ComisionesListProps) => {
  const { comisiones, isLoading, isError } = useGetComisiones();

  const comisionesOrdenadas = useMemo(() => {
    if (!comisiones) return [];
    return [...comisiones].sort((a, b) => {
      const materiaComp = a.Materia.localeCompare(b.Materia);
      if (materiaComp !== 0) return materiaComp;
      return a.Division.localeCompare(b.Division);
    });
  }, [comisiones]);

  if (isLoading) {
    return <AdminTableSkeleton columns={columns} />;
  }

  if (isError) {
    return <ErrorMessage message="Error al cargar las comisiones." />;
  }

  return (
    <AdminTable<Comision>
      data={comisionesOrdenadas}
      columns={columns}
      onEdit={onEditDocente}
      // No se pasan onDelete ni onMaterias porque no se necesitan aquí
    />
  );
};
