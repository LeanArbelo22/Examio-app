import { DashboardCard } from "@/components/ui/DashboardCard";

// los colores de acento son para los iconos/bordes.
const dashboardOptions = [
  {
    title: "Carreras",
    description: "",
    icon: "📜",
    href: "/admin/carreras",
    accentColor: "text-yellow-600 border-yellow-200",
  },
  {
    title: "Materias",
    description: "",
    icon: "📚",
    href: "admin/materias",
    accentColor: "text-red-600 border-red-200",
  },
  {
    title: "Comisiones",
    description: "",
    icon: "🗓️",
    href: "admin/comisiones",
    accentColor: "text-purple-600 border-purple-200",
  },
  {
    title: "Docentes",
    description: "",
    icon: "👨‍🏫",
    href: "/admin/docentes",
    accentColor: "text-indigo-600 border-indigo-200",
  },
  {
    title: "Alumnos",
    description: "",
    icon: "🧑‍🎓",
    href: "/admin/alumnos",
    accentColor: "text-green-600 border-green-200",
  },
  /* {
    title: "Resultados",
    description: "Visualización y carga de notas y calificaciones finales.",
    icon: "📊",
    href: "/resultados",
    accentColor: "text-blue-600 border-blue-200",
  },
  {
    title: "Reportes",
    description: "Generación de informes académicos y de gestión.",
    icon: "📈",
    href: "/reportes",
    accentColor: "text-pink-600 border-pink-200",
  },
  {
    title: "Configuración",
    description: "Ajustes del sistema y perfiles de usuario.",
    icon: "⚙️",
    href: "/configuracion",
    accentColor: "text-gray-600 border-gray-200",
  }, */
];

export default function InstitucionPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="p-4">
        <div className="max-w-7xl mx-auto flex justify-end items-center">
          <div className="text-2xl font-black text-indigo-600">
            NOMBRE INSTITUCIÓN
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Panel de Administración
          </h1>
          <hr className="mt-4 border-gray-200" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {dashboardOptions.map((option) => (
            <DashboardCard key={option.title} {...option} />
          ))}
        </div>
      </main>
    </div>
  );
}
