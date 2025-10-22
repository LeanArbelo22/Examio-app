"use client";

import { useState } from "react";
import { Carrera } from "@/types/index";
import { AdminPageLayout } from "@/components/admin/AdminPageLayout";
import { CarrerasList } from "@/components/admin/carreras/CarrerasList";
import { CarrerasForm } from "@/components/admin/carreras/CarrerasForm";
import { Modal } from "@/components/modals/Modal";
import { DetalleCarreraModal } from "@/components/admin/carreras/DetalleCarreraModal";
import { useDeleteCarrera } from "@/hooks/useCarreras";


export default function CarrerasPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [carreraEnEdicion, setCarreraEnEdicion] = useState<Carrera | null>(
    null
  ); // podria ser selectedCarrera, se usan separados para evitar bugs
  const [selectedCarrera, setSelectedCarrera] = useState<Carrera | null>(null);
  const [openSection, setOpenSection] = useState<"ver" | "agregar">("ver");

  const { mutate: eliminarCarrera, isPending: isDeleting } = useDeleteCarrera();

  // cuando clickea editar
  const handleEdit = (carrera: Carrera) => {
    setCarreraEnEdicion(carrera);
    setOpenSection("agregar");
  };

  // para inhabilitar carrera
  const handleDelete = (carrera: Carrera) => {
    if (window.confirm(`¿Estas seguro de que queres eliminar la carrera "${carrera.Nombre}"?`)) {
      eliminarCarrera(carrera.Id);
    }
  };

  // para cuando se termina de editar/crear
  const handleFinishEditing = () => {
    setCarreraEnEdicion(null);
    setOpenSection("ver");
  };

  // cuando clickea Ver Materias abre modal
  const handleViewMaterias = (carrera: Carrera) => {
    setSelectedCarrera(carrera);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCarrera(null);
  };

  return (
    <>
      <AdminPageLayout
        title="Carreras"
        childrenVer={
          <CarrerasList
            onViewDetails={handleViewMaterias}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        }
        childrenAgregar={
          <CarrerasForm
            carreraAEditar={carreraEnEdicion}
            onFinish={handleFinishEditing}
          />
        }
        activeSection={openSection}
        onSectionChange={setOpenSection}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={`Plan de Estudio - ${selectedCarrera?.Nombre || "..."}`}
      >
        {selectedCarrera && (
          <DetalleCarreraModal carreraId={selectedCarrera.Id} />
        )}
      </Modal>
    </>
  );
}
