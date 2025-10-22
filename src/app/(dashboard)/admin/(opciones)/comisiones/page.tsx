"use client";

import { useState } from "react";
import { AdminPageLayout } from "@/components/admin/AdminPageLayout";
import { ComisionesList } from "@/components/admin/comisiones/ComisionesList";
import { ComisionesForm } from "@/components/admin/comisiones/ComisionesForm";
import { Comision } from "@/types/index";
import { Modal } from "@/components/modals/Modal";
import { AsignarDocenteModal } from "@/components/admin/comisiones/AsignarDocenteModal";

export default function ComisionesPage() {
  const [openSection, setOpenSection] = useState<"ver" | "agregar">("ver");

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedComision, setSelectedComision] = useState<Comision | null>(
    null
  );

  const handleFinishForm = () => {
    setOpenSection("ver");
  };

  const handleEditDocente = (comision: Comision) => {
    setSelectedComision(comision);
    setIsEditModalOpen(true);
    console.log(
      "Abrir modal para editar docente de comisión:",
      comision.IdMateriaDivision
    );
  };

  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
    setSelectedComision(null);
  };

  return (
    <>
      <AdminPageLayout
        title="Gestión de Comisiones"
        childrenVer={<ComisionesList onEditDocente={handleEditDocente} />}
        childrenAgregar={<ComisionesForm onFinish={handleFinishForm} />}
        activeSection={openSection}
        onSectionChange={setOpenSection}
      />

      <Modal
        isOpen={isEditModalOpen}
        onClose={handleCloseEditModal}
        title={`Asignar Docente a ${selectedComision?.Materia || "..."} - ${
          selectedComision?.Division || "..."
        }`}
      >
        {selectedComision && (
          <AsignarDocenteModal
            comisionId={selectedComision.IdMateriaDivision}
            docenteActualNombre={selectedComision.DocenteAsignado}
            onSuccess={handleCloseEditModal}
          />
        )}
      </Modal>
    </>
  );
}
