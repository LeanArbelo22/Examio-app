"use client";

import { useState } from "react";
import { Materia } from "@/types/index";
import { AdminPageLayout } from "@/components/admin/AdminPageLayout";
import { MateriasList } from "@/components/admin/materias/MateriasList";
import { MateriasForm } from "@/components/admin/materias/MateriasForm";
import { Modal } from "@/components/modals/Modal";
import { DetalleMateriaModal } from "@/components/admin/materias/DetalleMateriaModal";
import { useDeleteMateria } from "@/hooks/useMaterias";

export default function MateriasPage() {
  const [openSection, setOpenSection] = useState<"ver" | "agregar">("ver");
  const [materiaEnEdicion, setMateriaEnEdicion] = useState<Materia | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMateria, setSelectedMateria] = useState<Materia | null>(null);

  const { mutate: eliminarMateria, isPending: isDeleting } = useDeleteMateria();

  // eliminar
  const handleDeleteMateria = (materia: Materia) => {
    if (
      window.confirm(
        `¿Estas seguro de que queres eliminar la materia "${materia.Nombre}"?`
      )
    ) {
      eliminarMateria(materia.Id);
    }
  };

  // editar
  const handleEditMateria = (materia: Materia) => {
    setMateriaEnEdicion(materia);
    setOpenSection("agregar"); // Cambia a la vista del formulario
  };

  const handleFinishEditing = () => {
    setMateriaEnEdicion(null);
    setOpenSection("ver");
  };

  const handleViewDetails = (materia: Materia) => {
    setSelectedMateria(materia);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedMateria(null);
  };

  return (
    <>
      <AdminPageLayout
        title={"Materias"}
        childrenVer={
          <MateriasList
            onEdit={handleEditMateria}
            onViewDetails={handleViewDetails}
            onDelete={handleDeleteMateria}
          />
        }
        childrenAgregar={
          <MateriasForm
            materiaAEditar={materiaEnEdicion}
            onFinish={handleFinishEditing}
          />
        }
        activeSection={openSection}
        onSectionChange={setOpenSection}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={`Detalles de: ${selectedMateria?.Nombre || "..."}`}
      >
        {selectedMateria && (
          <DetalleMateriaModal materiaId={selectedMateria.Id} />
        )}
      </Modal>
    </>
  );
}
