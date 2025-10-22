import { LoginForm } from "@/components/forms/LoginForm";

// pagina de login - solo contiene componente LoginForm
export default function LoginPage() {
  return (
    <div className='max-screen-height bg-gradient-to-br from-gray-50 to-indigo-100 p-8 flex flex-col justify-center py-12 sm:px-6 lg:px-8'>
      <LoginForm />
    </div>
  );
}
