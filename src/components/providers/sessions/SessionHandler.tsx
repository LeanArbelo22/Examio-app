"use client";

import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { SessionExpiredModal } from "@/components/modals/SessionExpiredModal";

// verifica el estado de la sesion del usuario, si expira muestra un modal y cierra la sesion
export function SessionHandler() {
  const { data: session, status } = useSession(); // info de la sesion
  const [showModal, setShowModal] = useState(false); // condicion para mostrar modal

  useEffect(() => {
    let timeout: NodeJS.Timeout; // ! verificar tipo

    // logica para detectar cuando expira la sesion
    if (status === "authenticated" && session?.expires) {
      const expTime = new Date(session.expires).getTime();
      const timeLeft = expTime - Date.now(); // cuanto falta para que expire

      // si la sesion todavia no expira, se programa un timer
      if (timeLeft > 0) {
        timeout = setTimeout(() => {
          // volvemos a verificar que siga autenticado y mostramos el modal
          status === "authenticated" && setShowModal(true);
        }, timeLeft);
      } else {
        // si por algun motivo la sesion ya estaba expirada, muestra el modal
        setShowModal(true);
      }

      // limpia el timeout cuando cambien las dependencias o se vuelva a montar
      return () => {
        if (timeout) clearTimeout(timeout);
      };
    }
  }, [session?.expires, status]);

  // al presionar el boton del modal, se cierra sesion y redirige a "/"
  const handleLogout = () => {
    setShowModal(false);
    signOut({ callbackUrl: "/" });
  };

  // modal condicional
  return showModal ? <SessionExpiredModal onConfirm={handleLogout} /> : null;
}
