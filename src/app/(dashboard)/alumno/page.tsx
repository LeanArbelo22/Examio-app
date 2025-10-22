import Link from "next/link";

// !! REFACTORIZAR
export default function Page() {
  return (
    <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>

      <div className='bg-white p-6 rounded-xl shadow-sm border border-gray-200'>
        <h3 className='text-lg font-semibold text-indigo-600 mb-4'>
          📝 Actividades pendientes
        </h3>
        <ul className='space-y-2'>
          <Link href={"/alumno/matematica/1"} className='text-sm underline'>
            Matemáticas II - 15/03
          </Link>
          <li className='text-sm'>Física I - 18/03</li>
        </ul>
      </div>


      <div className='bg-white p-6 rounded-xl shadow-sm border border-gray-200'>
        <h3 className='text-lg font-semibold text-indigo-600 mb-4'>
          ✅ Tus resultados
        </h3>
        <div className='space-y-2'>
          <p className='text-sm'>Historia: 8.5</p>
          <p className='text-sm'>Química: 7.0</p>
        </div>
      </div>


      <div className='bg-white p-6 rounded-xl shadow-sm border border-gray-200'>
        <h3 className='text-lg font-semibold text-indigo-600 mb-4'>
          🚀 Otras acciones
        </h3>
        <button className='w-full text-sm bg-indigo-50 text-indigo-700 p-2 rounded-md hover:bg-indigo-100 opacity-50 cursor-not-allowed'>
          Ver calendario
        </button>
      </div>
    </div>
  );
}
