"use client";

interface AdminPageLayoutProps {
  title: string;
  childrenVer: React.ReactNode;
  childrenAgregar: React.ReactNode;
  activeSection: "ver" | "agregar"; // el padre dice que mostrar
  onSectionChange: (section: "ver" | "agregar") => void; // el hijo le avisa al padre
}

// layout de cada opcion a la que se accede desde el rol admin
// contiene la logica de cambiar entre Ver / Agregar en Carreras, Docente, Alumno, Materias...
export function AdminPageLayout({
  title,
  childrenVer,
  childrenAgregar,
  activeSection, 
  onSectionChange,
}: AdminPageLayoutProps) {
  return (
    <div className="max-w-5xl mx-auto bg-white shadow-sm rounded-lg border border-gray-100 p-8 mt-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">{title}</h1>

      <div className="flex flex-wrap gap-4 mb-8">
        <button
          onClick={() => onSectionChange("ver")}
          className={`px-5 py-2 rounded-md font-medium border transition-all ${
            activeSection === "ver"
              ? "bg-indigo-600 text-white border-transparent"
              : "bg-white text-indigo-600 border-indigo-600 hover:bg-indigo-50"
          }`}
        >
          Ver Registros
        </button>
        <button
          onClick={() => onSectionChange("agregar")}
          className={`px-5 py-2 rounded-md font-medium border transition-all ${
            activeSection === "agregar"
              ? "bg-indigo-600 text-white border-transparent"
              : "bg-white text-indigo-600 border-indigo-600 hover:bg-indigo-50"
          }`}
        >
          Agregar
        </button>
      </div>

      <div className="animate-fadeIn">
        {activeSection === "ver" && childrenVer}
        {activeSection === "agregar" && childrenAgregar}
      </div>
    </div>
  );
}