import { Header } from "@/components/layout/Header";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";

// layout de la vista principal que tendra cada usuario al loguearse
export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  return (
    <div className="max-screen-height bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* header con rol y nombre */}
        <Header session={session} />

        {children}
      </div>
    </div>
  );
}
