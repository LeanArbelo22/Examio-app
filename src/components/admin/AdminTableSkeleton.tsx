interface Column {
  key: string;
  label: string;
}

interface TableProps {
  columns: Column[];
}

// esqueleto de AdminTable, sirve cuando la peticion a la API se esta cargando
export function AdminTableSkeleton({ columns }: TableProps) {
  const data: (string | undefined)[] = Array(5).fill(undefined);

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
            <th>Opciones</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} className="border-b bg-gray-50">
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-2">
                  <div className="w-full h-4 bg-indigo-200 rounded animate-pulse"></div>
                </td>
              ))}
              
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
