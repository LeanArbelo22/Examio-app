"use client";

import React, { ReactNode, useEffect, useState } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline"; // icono de cierre

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  // estado para controlar la animacion de salida
  const [showModal, setShowModal] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      setShowModal(true);
    } else {
      // espera a que la animacion de salida termine antes de dejar de renderizar el componente
      const timer = setTimeout(() => setShowModal(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // si no debe mostrar el modal, no renderiza nada
  if (!showModal) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 p-4 transition-opacity duration-300 ease-out 
                ${isOpen ? "opacity-100" : "opacity-0"}`}
      // al hacer clic en el fondo se cierra el modal
      onClick={onClose}
    >
      <div
        // detiene la propagacion del clic para que no se cierre al hacer clic dentro del panel
        onClick={(e) => e.stopPropagation()}
        className={`bg-white rounded-xl shadow-2xl w-full max-w-2xl transform transition-all duration-300 ease-out 
                  ${
                    isOpen
                      ? "opacity-100 scale-100 translate-y-0"
                      : "opacity-0 scale-95 translate-y-10"
                  }`}
        role="dialog"
        aria-modal="true"
      >
        <div className="p-6 flex justify-between items-start">
          <h3 className="text-xl font-bold text-gray-900">{title}</h3>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-gray-400 hover:bg-gray-200 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label="Cerrar modal"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>
        <div className="px-6 pb-6 max-h-[70vh] overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
