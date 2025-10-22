"use client";

import { SessionProvider } from "next-auth/react";
import { SessionHandler } from "./sessions/SessionHandler";
import { Session } from "next-auth";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// instancia de tan stack query
const queryClient = new QueryClient();

// contenedor global que envuelve la app para que cualquier componente pueda acceder a la sesion y al estado global del servidor (api)
export function Providers({
  children,
  session,
}: {
  children: React.ReactNode;
  session: Session | null;
}) {
  return (
    <QueryClientProvider client={queryClient}>
      <SessionProvider session={session}>
        <SessionHandler />
        {children} {/* children es el app/layout */}
      </SessionProvider>
    </QueryClientProvider>
  );
}
