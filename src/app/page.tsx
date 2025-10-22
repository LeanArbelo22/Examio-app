import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import type { NextPage } from "next";
import Link from "next/link";

// home o landing page (rehacer)
const Home: NextPage = () => {
  const benefits = [
    {
      title: "Antifraude",
      desc: "Mecanismos que limitan comportamientos prohibidos",
    },
    {
      title: "Flexible",
      desc: "Multiples tipos de actividades",
    },
    {
      title: "Analizable",
      desc: "Metricas y analiticas de resultados",
    },
  ];

  return (
    <div className='max-screen-height bg-white flex flex-col justify-between'>
      <div className='mx-auto max-w-7xl py-16 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center flex-grow'>
        <div className='text-center'>
          <h1 className='text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl'>
            Plataforma de Evaluaciones Académicas
          </h1>
        </div>

        <div className='mt-12 grid gap-8 md:grid-cols-3'>
          {benefits.map((item) => (
            <div key={item.title} className='rounded-lg bg-indigo-50 p-6'>
              <h3 className='text-lg font-medium text-indigo-600'>
                {item.title}
              </h3>
              <p className='mt-2 text-gray-600'>{item.desc}</p>
            </div>
          ))}
        </div>

        <Link href='/login' className='mt-12 text-center inline-block'>
          <Button className='inline-flex items-center bg-indigo-600 px-6 py-3 text-lg hover:bg-indigo-700'>
            Comenzar ahora
          </Button>
        </Link>
      </div>
      <Footer />
    </div>
  );
};

export default Home;
