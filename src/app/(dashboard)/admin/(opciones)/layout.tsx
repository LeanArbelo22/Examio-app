export default function AdminOptionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className='min-h-screen bg-gray-50'>
      {/* Header */}
      <header className='p-4'>
        <div className='max-w-7xl mx-auto flex justify-end items-center'>
          <div className='text-2xl font-black text-indigo-600'>
            NOMBRE INSTITUCIÓN
          </div>
        </div>
      </header>

      {/* Contenido */}
      <main className='max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8'>
        {children}
      </main>
    </div>
  );
}
