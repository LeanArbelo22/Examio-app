"use client";

import {
  PencilIcon,
  TrashIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/outline";

interface Column {
  key: string;
  label: string;
}

interface AdminTableProps<T extends Record<string, any>> {
  columns: Column[];
  data: T[];
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
  onDetails?: (row: T) => void;
}

// tabla para mostrar los datos una vez obtenidos en las opciones de admin
export function AdminTable<T extends Record<string, any>>({
  columns,
  data,
  onEdit,
  onDelete,
  onDetails,
}: AdminTableProps<T>) {
  if (!data || data.length === 0) {
    return (
      <div className="text-center text-gray-500 py-10 border rounded-lg bg-white">
        No hay registros disponibles.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-white border border-gray-100 rounded-lg shadow-sm">
      <table className="min-w-full text-sm text-gray-700">
        <thead className="bg-gray-50 border-b">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className="text-left font-semibold px-4 py-3 text-gray-600"
              >
                {col.label}
              </th>
            ))}
            {(onEdit || onDelete || onDetails) && (<th>Opciones</th>)}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} className="border-b hover:bg-gray-50 transition-colors">
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-4">
                  {row[col.key] ?? "-"}
                </td>
              ))}

              {(onEdit || onDelete || onDetails) && (
                <td className="px-4 py-2">
                  <div className="flex items-center justify-end gap-x-5">
                    {onEdit && (
                      <button
                        onClick={() => onEdit(row)}
                        className="cursor-pointer flex flex-col items-center gap-2 text-gray-600 hover:text-indigo-600 transition-colors"
                      >
                        <PencilIcon className="h-5 w-5" />
                        <span className="text-sm font-medium">Editar</span>
                      </button>
                    )}
                    {onDetails && (
                      <button
                        onClick={() => onDetails(row)}
                        className="cursor-pointer flex flex-col items-center gap-2 text-gray-600 hover:text-green-600 transition-colors"
                      >
                        <AcademicCapIcon className="h-5 w-5" />
                        <span className="text-sm font-medium">Detalle</span>
                      </button>
                    )}
                    {onDelete && (
                      <button
                        onClick={() => onDelete(row)}
                        className="cursor-pointer flex flex-col items-center gap-2 text-gray-600 hover:text-red-600 transition-colors"
                      >
                        <TrashIcon className="h-5 w-5" />
                        <span className="text-sm font-medium">Eliminar</span>
                      </button>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
