import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Providers } from "@/components/providers/Providers";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import "@/styles/globals.css";

// * Verificar fuentes despues
//import { Geist, Geist_Mono } from "next/font/google";

/* const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
}); */

export const metadata: Metadata = {
  title: "Examio",
  description: "Plataforma de Evaluaciones Antifraude",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerSession(authOptions);

  return (
    <html lang='es' className='h-full'>
      <body className='h-full'>
        <Providers session={session}>
          <div className='flex flex-col min-h-screen'>
            <Navbar />
            <main className='flex-1'>{children}</main>
            {/* aca iria footer si quisiera que se vea en toda la app */}
          </div>
        </Providers>
      </body>
    </html>
  );
}
