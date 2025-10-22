"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { loginSchema, LoginFormValues } from "@/lib/schemas/loginSchema";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import teamsLogo from "@/assets/images/teams-logo.svg";
import moodleLogo from "@/assets/images/moodle-logo.svg";

export function LoginForm() {
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  /* 
  Se define un estado `error` para almacenar mensajes de error. 
  Luego, se configura `useForm` con validación mediante `zodResolver` y `loginSchema`.

  La función `onSubmit` maneja el envío del formulario de login. 
  - Usa `signIn` con el proveedor 'credentials' y envía el email y la contraseña.
  - Si hay un error en la autenticación, muestra un mensaje de "Credenciales incorrectas".
  - Si no hay error, (antes intentaba obtener la sesión con `getSession`, pero está comentado).
  - Si ocurre un error inesperado, muestra un mensaje de error en el estado.
*/

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      const result = await signIn("credentials", {
        email: data.email,
        password: data.password,
        redirect: false,
      });

      if (result?.error) {
        setError(result.error); // error de credenciales incorrectas
      } else {
        router.push("/");
      }
    } catch (err) {
      setError("Ocurrió un error inesperado: " + err);
    }
  };

  return (
    <div className='max-w-md w-full mx-auto p-8 space-y-8 bg-white rounded-xl shadow-lg'>
      <div className='text-center'>
        <h2 className='text-3xl font-extrabold text-gray-900'>
          Iniciar sesión
        </h2>
        <div className='flex gap-10 justify-center my-3'>
          <Image
            src={teamsLogo}
            width={40}
            height={50}
            alt='Logo Teams'
            className='cursor-pointer'
          />
          <Image
            src={moodleLogo}
            width={60}
            height={50}
            alt='Logo Teams'
            className='cursor-pointer'
          />
        </div>
      </div>

      {error && (
        <div className='bg-red-50 text-red-600 p-3 rounded-md text-sm'>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className='mt-8 space-y-6'>
        <p className='mt-2 text-sm text-gray-600 text-center'>
          ...o con tu cuenta institucional
        </p>
        <div>
          <label
            htmlFor='email'
            className='block text-sm font-medium text-gray-700'
          >
            Correo
          </label>
          <input
            id='email'
            type='email'
            autoComplete='email'
            {...register("email")}
            className={`mt-1 block w-full px-4 py-2 rounded-md border ${
              errors.email ? "border-red-300" : "border-gray-300"
            } shadow-sm focus:border-indigo-500 focus:ring-indigo-500`}
          />
          {errors.email && (
            <p className='mt-1 text-sm text-red-600'>{errors.email.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor='password'
            className='block text-sm font-medium text-gray-700'
          >
            Contraseña
          </label>
          <input
            id='password'
            type='password'
            autoComplete='current-password'
            {...register("password")}
            className={`mt-1 block w-full px-4 py-2 rounded-md border ${
              errors.password ? "border-red-300" : "border-gray-300"
            } shadow-sm focus:border-indigo-500 focus:ring-indigo-500`}
          />
          {errors.password && (
            <p className='mt-1 text-sm text-red-600'>
              {errors.password.message}
            </p>
          )}
        </div>

        <div className='flex items-center justify-between'>
          <div className='flex items-center'>
            <input
              id='remember-me'
              name='remember-me'
              type='checkbox'
              className='h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500'
            />
            <label
              htmlFor='remember-me'
              className='ml-2 block text-sm text-gray-900'
            >
              Recordarme
            </label>
          </div>

          <div className='text-sm'>
            <Link
              href='#'
              className='font-medium text-indigo-600 hover:text-indigo-500'
            >
              ¿Olvidaste tu contraseña?
            </Link>
          </div>
        </div>

        <div>
          <button
            type='submit'
            disabled={isSubmitting}
            className='w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed'
          >
            {isSubmitting ? "Iniciando sesión..." : "Iniciar sesión"}
          </button>
        </div>
      </form>
    </div>
  );
}
